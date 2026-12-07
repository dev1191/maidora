import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as ee, o as te } from './dist-BbC2gxNI.js';
import { t as ne } from './image-Bg9yNbia.js';
import { t as re } from './pencil-CcfdWsuJ.js';
import { t as ie } from './plus-Dy-yH_lE.js';
import { t as ae } from './save-DbdcPGa9.js';
import { t as oe } from './upload-CEf_trP0.js';
import { t as se } from './status-badge-Cl7L3ahM.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as ce } from './app-input-ZmafDdP4.js';
import { t as le } from './app-select-DOtIdnTK.js';
import { t as ue } from './app-uploader-Ypg0b1cb.js';
import {
    Mt as de,
    Nt as fe,
    Pt as pe,
    gn as me,
    hn as he,
    jt as ge,
    mn as _e,
    u as ve,
} from './app-vZQhOQgb.js';
import {
    a as ye,
    i as be,
    n as xe,
    r as Se,
    t as Ce,
} from './card-yu7HIpAT.js';
import { t as we } from './checkbox-C203fnkL.js';
import { t as Te } from './label-DpFyToQa.js';
var Ee = t(),
    De = e(n(), 1),
    a = r();
function o(e) {
    let t = (0, Ee.c)(110),
        { categories: n, services: r } = e,
        o = String(n[0]?.id ?? ``),
        [s, Ae] = (0, De.useState)(null),
        c;
    t[0] === o
        ? (c = t[1])
        : ((c = {
              category_id: o,
              name: ``,
              description: ``,
              included_items_text: ``,
              excluded_items_text: ``,
              default_duration_minutes: `60`,
              pricing_model: `package`,
              requires_skill: !1,
              image: null,
          }),
          (t[0] = o),
          (t[1] = c));
    let l = te(c),
        u;
    t[2] !== s || t[3] !== r
        ? ((u = s === null ? null : (r.find((e) => e.id === s) ?? null)),
          (t[2] = s),
          (t[3] = r),
          (t[4] = u))
        : (u = t[4]);
    let d = u,
        f;
    t[5] === n ? (f = t[6]) : ((f = n.map(je)), (t[5] = n), (t[6] = f));
    let p = f,
        m;
    t[7] === l
        ? (m = t[8])
        : ((m = function (e) {
              (Ae(e.id),
                  l.setData({
                      category_id: String(e.category_id),
                      name: e.name,
                      description: e.description ?? ``,
                      included_items_text: (e.included_items ?? []).join(`
`),
                      excluded_items_text: (e.excluded_items ?? []).join(`
`),
                      default_duration_minutes: String(
                          e.default_duration_minutes,
                      ),
                      pricing_model: e.pricing_model,
                      requires_skill: e.requires_skill,
                      image: null,
                  }),
                  l.clearErrors());
          }),
          (t[7] = l),
          (t[8] = m));
    let h = m,
        g;
    t[9] !== o || t[10] !== l
        ? ((g = function () {
              (Ae(null),
                  l.setData({
                      category_id: o,
                      name: ``,
                      description: ``,
                      included_items_text: ``,
                      excluded_items_text: ``,
                      default_duration_minutes: `60`,
                      pricing_model: `package`,
                      requires_skill: !1,
                      image: null,
                  }),
                  l.clearErrors());
          }),
          (t[9] = o),
          (t[10] = l),
          (t[11] = g))
        : (g = t[11]);
    let _ = g,
        v;
    t[12] !== _ || t[13] !== d || t[14] !== l
        ? ((v = function (e) {
              (e.preventDefault(),
                  d
                      ? (l.transform(ke),
                        l.post(pe.url(d.id), {
                            forceFormData: !0,
                            preserveScroll: !0,
                            onSuccess: () => _(),
                        }))
                      : (l.transform(Oe),
                        l.post(de().url, {
                            preserveScroll: !0,
                            onSuccess: () => _(),
                        })));
          }),
          (t[12] = _),
          (t[13] = d),
          (t[14] = l),
          (t[15] = v))
        : (v = t[15]);
    let y = v,
        b = d ? `Edit ${d.name}` : `Add Service`,
        x;
    t[16] === b
        ? (x = t[17])
        : ((x = (0, a.jsx)(ye, { children: b })), (t[16] = b), (t[17] = x));
    let Me = d
            ? `Update service details, duration, or cover image.`
            : `Define a bookable service under a category.`,
        S;
    t[18] === Me
        ? (S = t[19])
        : ((S = (0, a.jsx)(Se, { children: Me })), (t[18] = Me), (t[19] = S));
    let C;
    t[20] !== S || t[21] !== x
        ? ((C = (0, a.jsxs)(be, { children: [x, S] })),
          (t[20] = S),
          (t[21] = x),
          (t[22] = C))
        : (C = t[22]);
    let w;
    t[23] === l
        ? (w = t[24])
        : ((w = (e) => l.setData(`category_id`, e)), (t[23] = l), (t[24] = w));
    let T;
    t[25] !== p ||
    t[26] !== l.data.category_id ||
    t[27] !== l.errors.category_id ||
    t[28] !== w
        ? ((T = (0, a.jsx)(le, {
              id: `service-category`,
              label: `Category`,
              value: l.data.category_id,
              onValueChange: w,
              options: p,
              placeholder: `Select a category`,
              error: l.errors.category_id,
          })),
          (t[25] = p),
          (t[26] = l.data.category_id),
          (t[27] = l.errors.category_id),
          (t[28] = w),
          (t[29] = T))
        : (T = t[29]);
    let E;
    t[30] === l
        ? (E = t[31])
        : ((E = (e) => l.setData(`name`, e.target.value)),
          (t[30] = l),
          (t[31] = E));
    let D;
    t[32] !== l.data.name || t[33] !== l.errors.name || t[34] !== E
        ? ((D = (0, a.jsx)(ce, {
              id: `service-name`,
              label: `Name`,
              value: l.data.name,
              onChange: E,
              error: l.errors.name,
              required: !0,
          })),
          (t[32] = l.data.name),
          (t[33] = l.errors.name),
          (t[34] = E),
          (t[35] = D))
        : (D = t[35]);
    let O;
    t[36] === l
        ? (O = t[37])
        : ((O = (e) => l.setData(`description`, e.target.value)),
          (t[36] = l),
          (t[37] = O));
    let k;
    t[38] !== l.data.description ||
    t[39] !== l.errors.description ||
    t[40] !== O
        ? ((k = (0, a.jsx)(ce, {
              id: `service-description`,
              label: `Description`,
              value: l.data.description,
              onChange: O,
              error: l.errors.description,
          })),
          (t[38] = l.data.description),
          (t[39] = l.errors.description),
          (t[40] = O),
          (t[41] = k))
        : (k = t[41]);
    let A;
    t[42] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, a.jsx)(Te, {
              htmlFor: `service-included-items`,
              children: `What's Included (one per line)`,
          })),
          (t[42] = A))
        : (A = t[42]);
    let j;
    t[43] === l
        ? (j = t[44])
        : ((j = (e) => l.setData(`included_items_text`, e.target.value)),
          (t[43] = l),
          (t[44] = j));
    let M;
    t[45] !== l.data.included_items_text || t[46] !== j
        ? ((M = (0, a.jsxs)(`div`, {
              className: `grid gap-1.5`,
              children: [
                  A,
                  (0, a.jsx)(`textarea`, {
                      id: `service-included-items`,
                      rows: 3,
                      value: l.data.included_items_text,
                      onChange: j,
                      placeholder: `Dusting & wiping
Floor mopping`,
                      className: `flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50`,
                  }),
              ],
          })),
          (t[45] = l.data.included_items_text),
          (t[46] = j),
          (t[47] = M))
        : (M = t[47]);
    let N;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, a.jsx)(Te, {
              htmlFor: `service-excluded-items`,
              children: `Not Included (one per line)`,
          })),
          (t[48] = N))
        : (N = t[48]);
    let P;
    t[49] === l
        ? (P = t[50])
        : ((P = (e) => l.setData(`excluded_items_text`, e.target.value)),
          (t[49] = l),
          (t[50] = P));
    let F;
    t[51] !== l.data.excluded_items_text || t[52] !== P
        ? ((F = (0, a.jsxs)(`div`, {
              className: `grid gap-1.5`,
              children: [
                  N,
                  (0, a.jsx)(`textarea`, {
                      id: `service-excluded-items`,
                      rows: 3,
                      value: l.data.excluded_items_text,
                      onChange: P,
                      placeholder: `Deep carpet shampooing
Exterior windows`,
                      className: `flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50`,
                  }),
              ],
          })),
          (t[51] = l.data.excluded_items_text),
          (t[52] = P),
          (t[53] = F))
        : (F = t[53]);
    let I;
    t[54] === l
        ? (I = t[55])
        : ((I = (e) => l.setData(`default_duration_minutes`, e.target.value)),
          (t[54] = l),
          (t[55] = I));
    let L;
    t[56] !== l.data.default_duration_minutes ||
    t[57] !== l.errors.default_duration_minutes ||
    t[58] !== I
        ? ((L = (0, a.jsx)(ce, {
              id: `service-duration`,
              label: `Default Duration (mins)`,
              type: `number`,
              value: l.data.default_duration_minutes,
              onChange: I,
              error: l.errors.default_duration_minutes,
              required: !0,
          })),
          (t[56] = l.data.default_duration_minutes),
          (t[57] = l.errors.default_duration_minutes),
          (t[58] = I),
          (t[59] = L))
        : (L = t[59]);
    let R;
    t[60] === l
        ? (R = t[61])
        : ((R = (e) => l.setData(`requires_skill`, e === !0)),
          (t[60] = l),
          (t[61] = R));
    let z;
    t[62] !== l.data.requires_skill || t[63] !== R
        ? ((z = (0, a.jsx)(we, {
              id: `requires-skill`,
              checked: l.data.requires_skill,
              onCheckedChange: R,
          })),
          (t[62] = l.data.requires_skill),
          (t[63] = R),
          (t[64] = z))
        : (z = t[64]);
    let B;
    t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, a.jsx)(Te, {
              htmlFor: `requires-skill`,
              className: `cursor-pointer font-normal`,
              children: `Requires skill approval`,
          })),
          (t[65] = B))
        : (B = t[65]);
    let V;
    t[66] === z
        ? (V = t[67])
        : ((V = (0, a.jsxs)(`div`, {
              className: `flex items-center gap-2.5 rounded-[10px] border border-border px-3 py-2.5`,
              children: [z, B],
          })),
          (t[66] = z),
          (t[67] = V));
    let Ne = l.data.image ?? d?.image_url ?? null,
        H;
    t[68] === l
        ? (H = t[69])
        : ((H = (e) => l.setData(`image`, e)), (t[68] = l), (t[69] = H));
    let U;
    t[70] !== l.errors.image || t[71] !== Ne || t[72] !== H
        ? ((U = (0, a.jsx)(ue, {
              id: `service-image`,
              label: `Image (optional)`,
              accept: `image/jpeg,image/png,image/webp`,
              description: `JPG, PNG or WEBP`,
              value: Ne,
              onChange: H,
              error: l.errors.image,
          })),
          (t[70] = l.errors.image),
          (t[71] = Ne),
          (t[72] = H),
          (t[73] = U))
        : (U = t[73]);
    let W;
    t[74] === d
        ? (W = t[75])
        : ((W = d ? (0, a.jsx)(ae, {}) : (0, a.jsx)(ie, {})),
          (t[74] = d),
          (t[75] = W));
    let Pe = d ? `Save Service` : `Create Service`,
        G;
    t[76] !== l.processing || t[77] !== W || t[78] !== Pe
        ? ((G = (0, a.jsx)(i, {
              type: `submit`,
              className: `w-full`,
              loading: l.processing,
              icon: W,
              children: Pe,
          })),
          (t[76] = l.processing),
          (t[77] = W),
          (t[78] = Pe),
          (t[79] = G))
        : (G = t[79]);
    let K;
    t[80] !== _ || t[81] !== d
        ? ((K =
              d &&
              (0, a.jsx)(i, {
                  type: `button`,
                  variant: `destructive`,
                  className: `w-full`,
                  onClick: _,
                  children: `Cancel Editing`,
              })),
          (t[80] = _),
          (t[81] = d),
          (t[82] = K))
        : (K = t[82]);
    let q;
    t[83] !== G || t[84] !== K
        ? ((q = (0, a.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [G, K],
          })),
          (t[83] = G),
          (t[84] = K),
          (t[85] = q))
        : (q = t[85]);
    let J;
    t[86] !== y ||
    t[87] !== T ||
    t[88] !== D ||
    t[89] !== k ||
    t[90] !== M ||
    t[91] !== F ||
    t[92] !== L ||
    t[93] !== V ||
    t[94] !== U ||
    t[95] !== q
        ? ((J = (0, a.jsx)(xe, {
              children: (0, a.jsxs)(`form`, {
                  onSubmit: y,
                  className: `space-y-4`,
                  children: [T, D, k, M, F, L, V, U, q],
              }),
          })),
          (t[86] = y),
          (t[87] = T),
          (t[88] = D),
          (t[89] = k),
          (t[90] = M),
          (t[91] = F),
          (t[92] = L),
          (t[93] = V),
          (t[94] = U),
          (t[95] = q),
          (t[96] = J))
        : (J = t[96]);
    let Y;
    t[97] !== C || t[98] !== J
        ? ((Y = (0, a.jsxs)(Ce, { children: [C, J] })),
          (t[97] = C),
          (t[98] = J),
          (t[99] = Y))
        : (Y = t[99]);
    let X;
    t[100] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, a.jsxs)(be, {
              children: [
                  (0, a.jsx)(ye, { children: `Services` }),
                  (0, a.jsx)(Se, {
                      children: `Upload cover images and manage service availability.`,
                  }),
              ],
          })),
          (t[100] = X))
        : (X = t[100]);
    let Z;
    t[101] !== d?.id || t[102] !== r || t[103] !== h
        ? ((Z =
              r.length === 0
                  ? (0, a.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No services yet. Add a service on the left to get started.`,
                    })
                  : r.map((e) => {
                        let t = d?.id === e.id;
                        return (0, a.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${t ? `rounded-[10px] bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, a.jsxs)(`div`, {
                                        className: `flex min-w-0 items-center gap-3`,
                                        children: [
                                            (0, a.jsxs)(_e, {
                                                className: `size-10 rounded-lg border border-border`,
                                                children: [
                                                    e.image_url &&
                                                        (0, a.jsx)(me, {
                                                            src: e.image_url,
                                                            alt: e.name,
                                                            className: `object-cover`,
                                                        }),
                                                    (0, a.jsx)(he, {
                                                        className: `rounded-lg`,
                                                        children: (0, a.jsx)(
                                                            ne,
                                                            {
                                                                className: `size-4 text-muted-foreground`,
                                                            },
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, a.jsxs)(`div`, {
                                                className: `min-w-0 space-y-1`,
                                                children: [
                                                    (0, a.jsx)(`p`, {
                                                        className: `truncate font-medium`,
                                                        children: e.name,
                                                    }),
                                                    (0, a.jsxs)(`div`, {
                                                        className: `flex flex-wrap items-center gap-2 text-xs text-muted-foreground`,
                                                        children: [
                                                            e.category_name &&
                                                                (0, a.jsx)(ve, {
                                                                    variant: `secondary`,
                                                                    className: `px-1.5 py-0 text-[11px]`,
                                                                    children:
                                                                        e.category_name,
                                                                }),
                                                            (0, a.jsxs)(
                                                                `span`,
                                                                {
                                                                    className: `tabular-nums`,
                                                                    children: [
                                                                        e.default_duration_minutes,
                                                                        ` `,
                                                                        `mins`,
                                                                    ],
                                                                },
                                                            ),
                                                            (0, a.jsxs)(
                                                                `span`,
                                                                {
                                                                    className: `tabular-nums`,
                                                                    children: [
                                                                        e.packages_count,
                                                                        ` `,
                                                                        `packages`,
                                                                    ],
                                                                },
                                                            ),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, a.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center gap-2`,
                                        children: [
                                            (0, a.jsxs)(`label`, {
                                                className: `inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-input bg-background px-2.5 text-xs font-medium shadow-xs transition-colors focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 hover:bg-accent hover:text-accent-foreground active:scale-[0.98]`,
                                                children: [
                                                    (0, a.jsx)(oe, {
                                                        className: `size-3.5`,
                                                    }),
                                                    (0, a.jsx)(`span`, {
                                                        children: e.image_url
                                                            ? `Replace Image`
                                                            : `Upload Image`,
                                                    }),
                                                    (0, a.jsx)(`input`, {
                                                        type: `file`,
                                                        accept: `image/jpeg,image/png,image/webp`,
                                                        className: `sr-only disabled:pointer-events-none disabled:opacity-50`,
                                                        onChange: (t) => {
                                                            let n =
                                                                t.target
                                                                    .files?.[0];
                                                            n &&
                                                                ee.post(
                                                                    ge.url(
                                                                        e.id,
                                                                    ),
                                                                    {
                                                                        image: n,
                                                                    },
                                                                    {
                                                                        forceFormData:
                                                                            !0,
                                                                        preserveScroll:
                                                                            !0,
                                                                    },
                                                                );
                                                        },
                                                    }),
                                                ],
                                            }),
                                            (0, a.jsx)(se, {
                                                status: e.active
                                                    ? `active`
                                                    : `offline`,
                                            }),
                                            (0, a.jsx)(i, {
                                                type: `button`,
                                                size: `icon`,
                                                variant: t
                                                    ? `default`
                                                    : `ghost`,
                                                onClick: () => h(e),
                                                'aria-label': `Edit ${e.name}`,
                                                children: (0, a.jsx)(re, {
                                                    className: `size-4`,
                                                }),
                                            }),
                                            (0, a.jsx)(i, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `outline`,
                                                onClick: () =>
                                                    ee.patch(
                                                        fe.url(e.id),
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
          (t[101] = d?.id),
          (t[102] = r),
          (t[103] = h),
          (t[104] = Z))
        : (Z = t[104]);
    let Q;
    t[105] === Z
        ? (Q = t[106])
        : ((Q = (0, a.jsxs)(Ce, {
              className: `lg:col-span-2`,
              children: [
                  X,
                  (0, a.jsx)(xe, {
                      className: `divide-y divide-border`,
                      children: Z,
                  }),
              ],
          })),
          (t[105] = Z),
          (t[106] = Q));
    let $;
    return (
        t[107] !== Y || t[108] !== Q
            ? (($ = (0, a.jsxs)(`div`, {
                  className: `grid gap-6 lg:grid-cols-3`,
                  children: [Y, Q],
              })),
              (t[107] = Y),
              (t[108] = Q),
              (t[109] = $))
            : ($ = t[109]),
        $
    );
}
function Oe(e) {
    return {
        category_id: e.category_id,
        name: e.name,
        description: e.description,
        default_duration_minutes: e.default_duration_minutes,
        pricing_model: e.pricing_model,
        requires_skill: e.requires_skill,
        ...(e.image instanceof File ? { image: e.image } : {}),
    };
}
function ke(e) {
    return {
        category_id: e.category_id,
        name: e.name,
        description: e.description,
        included_items: e.included_items_text
            .split(`
`)
            .map(Ae)
            .filter(Boolean),
        excluded_items: e.excluded_items_text
            .split(`
`)
            .map(s)
            .filter(Boolean),
        default_duration_minutes: e.default_duration_minutes,
        pricing_model: e.pricing_model,
        requires_skill: e.requires_skill,
        ...(e.image instanceof File ? { image: e.image } : {}),
        _method: `put`,
    };
}
function s(e) {
    return e.trim();
}
function Ae(e) {
    return e.trim();
}
function je(e) {
    return { label: e.name, value: String(e.id) };
}
export { o as ServicePartial };
