import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, o as ee } from './dist-BbC2gxNI.js';
import { t as te } from './image-Bg9yNbia.js';
import { t as ne } from './pencil-CcfdWsuJ.js';
import { t as a } from './plus-Dy-yH_lE.js';
import { t as o } from './save-DbdcPGa9.js';
import { t as re } from './status-badge-Cl7L3ahM.js';
import { t as s } from './app-button-DAWzg1RC.js';
import { t as c } from './app-input-ZmafDdP4.js';
import { t as ie } from './app-uploader-Ypg0b1cb.js';
import {
    Ft as l,
    It as u,
    Lt as d,
    gn as f,
    hn as p,
    mn as ae,
} from './app-vZQhOQgb.js';
import { a as m, i as h, n as g, r as _, t as v } from './card-yu7HIpAT.js';
var oe = t(),
    se = e(n(), 1),
    y = r(),
    b = { name: ``, description: ``, image: null };
function x(e) {
    let t = (0, oe.c)(67),
        { categories: n } = e,
        [r, x] = (0, se.useState)(null),
        S = ee(b),
        C;
    t[0] !== n || t[1] !== r
        ? ((C = r === null ? null : (n.find((e) => e.id === r) ?? null)),
          (t[0] = n),
          (t[1] = r),
          (t[2] = C))
        : (C = t[2]);
    let w = C,
        T;
    t[3] === S
        ? (T = t[4])
        : ((T = function (e) {
              (x(e.id),
                  S.setData({
                      name: e.name,
                      description: e.description ?? ``,
                      image: null,
                  }),
                  S.clearErrors());
          }),
          (t[3] = S),
          (t[4] = T));
    let E = T,
        D;
    t[5] === S
        ? (D = t[6])
        : ((D = function () {
              (x(null), S.setData(b), S.clearErrors());
          }),
          (t[5] = S),
          (t[6] = D));
    let O = D,
        k;
    t[7] !== O || t[8] !== S || t[9] !== w
        ? ((k = function (e) {
              (e.preventDefault(),
                  w
                      ? (S.transform(le),
                        S.post(d.url(w.id), {
                            forceFormData: !0,
                            preserveScroll: !0,
                            onSuccess: () => O(),
                        }))
                      : (S.transform(ce),
                        S.post(l().url, {
                            preserveScroll: !0,
                            onSuccess: () => O(),
                        })));
          }),
          (t[7] = O),
          (t[8] = S),
          (t[9] = w),
          (t[10] = k))
        : (k = t[10]);
    let A = k,
        j = w ? `Edit ${w.name}` : `Add Category`,
        M;
    t[11] === j
        ? (M = t[12])
        : ((M = (0, y.jsx)(m, { children: j })), (t[11] = j), (t[12] = M));
    let N = w
            ? `Update category details or replace its cover image.`
            : `Create a top-level service grouping.`,
        P;
    t[13] === N
        ? (P = t[14])
        : ((P = (0, y.jsx)(_, { children: N })), (t[13] = N), (t[14] = P));
    let F;
    t[15] !== M || t[16] !== P
        ? ((F = (0, y.jsxs)(h, { children: [M, P] })),
          (t[15] = M),
          (t[16] = P),
          (t[17] = F))
        : (F = t[17]);
    let I;
    t[18] === S
        ? (I = t[19])
        : ((I = (e) => S.setData(`name`, e.target.value)),
          (t[18] = S),
          (t[19] = I));
    let L;
    t[20] !== S.data.name || t[21] !== S.errors.name || t[22] !== I
        ? ((L = (0, y.jsx)(c, {
              id: `category-name`,
              label: `Name`,
              value: S.data.name,
              onChange: I,
              error: S.errors.name,
              required: !0,
          })),
          (t[20] = S.data.name),
          (t[21] = S.errors.name),
          (t[22] = I),
          (t[23] = L))
        : (L = t[23]);
    let R;
    t[24] === S
        ? (R = t[25])
        : ((R = (e) => S.setData(`description`, e.target.value)),
          (t[24] = S),
          (t[25] = R));
    let z;
    t[26] !== S.data.description ||
    t[27] !== S.errors.description ||
    t[28] !== R
        ? ((z = (0, y.jsx)(c, {
              id: `category-description`,
              label: `Description`,
              value: S.data.description,
              onChange: R,
              error: S.errors.description,
          })),
          (t[26] = S.data.description),
          (t[27] = S.errors.description),
          (t[28] = R),
          (t[29] = z))
        : (z = t[29]);
    let B = S.data.image ?? w?.image_url ?? null,
        V;
    t[30] === S
        ? (V = t[31])
        : ((V = (e) => S.setData(`image`, e)), (t[30] = S), (t[31] = V));
    let H;
    t[32] !== S.errors.image || t[33] !== B || t[34] !== V
        ? ((H = (0, y.jsx)(ie, {
              id: `category-image`,
              label: `Image (optional)`,
              accept: `image/jpeg,image/png,image/webp`,
              description: `JPG, PNG or WEBP`,
              value: B,
              onChange: V,
              error: S.errors.image,
          })),
          (t[32] = S.errors.image),
          (t[33] = B),
          (t[34] = V),
          (t[35] = H))
        : (H = t[35]);
    let U;
    t[36] === w
        ? (U = t[37])
        : ((U = w ? (0, y.jsx)(o, {}) : (0, y.jsx)(a, {})),
          (t[36] = w),
          (t[37] = U));
    let W = w ? `Save Category` : `Create Category`,
        G;
    t[38] !== S.processing || t[39] !== U || t[40] !== W
        ? ((G = (0, y.jsx)(s, {
              type: `submit`,
              className: `w-full`,
              loading: S.processing,
              icon: U,
              children: W,
          })),
          (t[38] = S.processing),
          (t[39] = U),
          (t[40] = W),
          (t[41] = G))
        : (G = t[41]);
    let K;
    t[42] !== O || t[43] !== w
        ? ((K =
              w &&
              (0, y.jsx)(s, {
                  type: `button`,
                  variant: `destructive`,
                  className: `w-full`,
                  onClick: O,
                  children: `Cancel Editing`,
              })),
          (t[42] = O),
          (t[43] = w),
          (t[44] = K))
        : (K = t[44]);
    let q;
    t[45] !== G || t[46] !== K
        ? ((q = (0, y.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [G, K],
          })),
          (t[45] = G),
          (t[46] = K),
          (t[47] = q))
        : (q = t[47]);
    let J;
    t[48] !== A || t[49] !== L || t[50] !== z || t[51] !== H || t[52] !== q
        ? ((J = (0, y.jsx)(g, {
              children: (0, y.jsxs)(`form`, {
                  onSubmit: A,
                  className: `space-y-4`,
                  children: [L, z, H, q],
              }),
          })),
          (t[48] = A),
          (t[49] = L),
          (t[50] = z),
          (t[51] = H),
          (t[52] = q),
          (t[53] = J))
        : (J = t[53]);
    let Y;
    t[54] !== J || t[55] !== F
        ? ((Y = (0, y.jsxs)(v, { children: [F, J] })),
          (t[54] = J),
          (t[55] = F),
          (t[56] = Y))
        : (Y = t[56]);
    let X;
    t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, y.jsxs)(h, {
              children: [
                  (0, y.jsx)(m, { children: `Categories` }),
                  (0, y.jsx)(_, {
                      children: `Active and inactive catalog categories.`,
                  }),
              ],
          })),
          (t[57] = X))
        : (X = t[57]);
    let Z;
    t[58] !== n || t[59] !== w?.id || t[60] !== E
        ? ((Z =
              n.length === 0
                  ? (0, y.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No categories yet. Add a category on the left to organize services.`,
                    })
                  : n.map((e) => {
                        let t = w?.id === e.id;
                        return (0, y.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${t ? `rounded-[10px] bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, y.jsxs)(`div`, {
                                        className: `flex min-w-0 items-center gap-3`,
                                        children: [
                                            (0, y.jsxs)(ae, {
                                                className: `size-10 rounded-lg border border-border`,
                                                children: [
                                                    e.image_url &&
                                                        (0, y.jsx)(f, {
                                                            src: e.image_url,
                                                            alt: e.name,
                                                            className: `object-cover`,
                                                        }),
                                                    (0, y.jsx)(p, {
                                                        className: `rounded-lg`,
                                                        children: (0, y.jsx)(
                                                            te,
                                                            {
                                                                className: `size-4 text-muted-foreground`,
                                                            },
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, y.jsxs)(`div`, {
                                                className: `min-w-0`,
                                                children: [
                                                    (0, y.jsx)(`p`, {
                                                        className: `truncate font-medium`,
                                                        children: e.name,
                                                    }),
                                                    (0, y.jsx)(`p`, {
                                                        className: `truncate text-xs text-muted-foreground`,
                                                        children: e.slug,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, y.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [
                                            (0, y.jsx)(re, {
                                                status: e.active
                                                    ? `active`
                                                    : `offline`,
                                            }),
                                            (0, y.jsx)(s, {
                                                type: `button`,
                                                size: `icon`,
                                                variant: t
                                                    ? `default`
                                                    : `ghost`,
                                                onClick: () => E(e),
                                                'aria-label': `Edit ${e.name}`,
                                                children: (0, y.jsx)(ne, {
                                                    className: `size-4`,
                                                }),
                                            }),
                                            (0, y.jsx)(s, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `outline`,
                                                onClick: () =>
                                                    i.patch(
                                                        u.url(e.id),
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
          (t[58] = n),
          (t[59] = w?.id),
          (t[60] = E),
          (t[61] = Z))
        : (Z = t[61]);
    let Q;
    t[62] === Z
        ? (Q = t[63])
        : ((Q = (0, y.jsxs)(v, {
              className: `lg:col-span-2`,
              children: [
                  X,
                  (0, y.jsx)(g, {
                      className: `divide-y divide-border`,
                      children: Z,
                  }),
              ],
          })),
          (t[62] = Z),
          (t[63] = Q));
    let $;
    return (
        t[64] !== Y || t[65] !== Q
            ? (($ = (0, y.jsxs)(`div`, {
                  className: `grid gap-6 lg:grid-cols-3`,
                  children: [Y, Q],
              })),
              (t[64] = Y),
              (t[65] = Q),
              (t[66] = $))
            : ($ = t[66]),
        $
    );
}
function ce(e) {
    return {
        name: e.name,
        description: e.description,
        ...(e.image instanceof File ? { image: e.image } : {}),
    };
}
function le(e) {
    return {
        name: e.name,
        description: e.description,
        ...(e.image instanceof File ? { image: e.image } : {}),
        _method: `put`,
    };
}
export { x as CategoryPartial };
