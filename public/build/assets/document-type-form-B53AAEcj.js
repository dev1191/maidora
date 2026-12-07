import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './plus-Dy-yH_lE.js';
import { t as r } from './save-DbdcPGa9.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-input-ZmafDdP4.js';
import { t as o } from './input-error-CZqAxwrS.js';
import { a as s, i as c, n as l, r as u, t as d } from './card-yu7HIpAT.js';
import { t as f } from './checkbox-C203fnkL.js';
import { t as p } from './label-DpFyToQa.js';
var m = e(),
    h = t(),
    g = {
        name: ``,
        slug: ``,
        description: ``,
        is_required: !0,
        requires_expiry: !1,
    };
function _(e) {
    let t = (0, m.c)(69),
        { form: g, editingType: _, onSubmit: v, onCancelEdit: y } = e,
        b = _ ? `Edit ${_.name}` : `Add Document Type`,
        x;
    t[0] === b
        ? (x = t[1])
        : ((x = (0, h.jsx)(s, { children: b })), (t[0] = b), (t[1] = x));
    let S = _
            ? `Update document type name, slug, or requirements.`
            : `Add a new KYC document requirement.`,
        C;
    t[2] === S
        ? (C = t[3])
        : ((C = (0, h.jsx)(u, { children: S })), (t[2] = S), (t[3] = C));
    let w;
    t[4] !== x || t[5] !== C
        ? ((w = (0, h.jsxs)(c, { children: [x, C] })),
          (t[4] = x),
          (t[5] = C),
          (t[6] = w))
        : (w = t[6]);
    let T;
    t[7] === g
        ? (T = t[8])
        : ((T = (e) => g.setData(`name`, e.target.value)),
          (t[7] = g),
          (t[8] = T));
    let E;
    t[9] !== g.data.name || t[10] !== g.errors.name || t[11] !== T
        ? ((E = (0, h.jsx)(a, {
              id: `doc-type-name`,
              label: `Name`,
              value: g.data.name,
              onChange: T,
              error: g.errors.name,
              required: !0,
          })),
          (t[9] = g.data.name),
          (t[10] = g.errors.name),
          (t[11] = T),
          (t[12] = E))
        : (E = t[12]);
    let D;
    t[13] === g
        ? (D = t[14])
        : ((D = (e) => g.setData(`slug`, e.target.value)),
          (t[13] = g),
          (t[14] = D));
    let O;
    t[15] !== g.data.slug || t[16] !== g.errors.slug || t[17] !== D
        ? ((O = (0, h.jsx)(a, {
              id: `doc-type-slug`,
              label: `Slug (optional)`,
              placeholder: `auto-generated from name`,
              value: g.data.slug,
              onChange: D,
              error: g.errors.slug,
          })),
          (t[15] = g.data.slug),
          (t[16] = g.errors.slug),
          (t[17] = D),
          (t[18] = O))
        : (O = t[18]);
    let k;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, h.jsx)(p, {
              htmlFor: `doc-type-description`,
              children: `Description`,
          })),
          (t[19] = k))
        : (k = t[19]);
    let A;
    t[20] === g
        ? (A = t[21])
        : ((A = (e) => g.setData(`description`, e.target.value)),
          (t[20] = g),
          (t[21] = A));
    let j;
    t[22] !== g.data.description || t[23] !== A
        ? ((j = (0, h.jsx)(`textarea`, {
              id: `doc-type-description`,
              rows: 3,
              value: g.data.description,
              onChange: A,
              className: `flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,border-color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20`,
          })),
          (t[22] = g.data.description),
          (t[23] = A),
          (t[24] = j))
        : (j = t[24]);
    let M;
    t[25] === g.errors.description
        ? (M = t[26])
        : ((M = (0, h.jsx)(o, { message: g.errors.description })),
          (t[25] = g.errors.description),
          (t[26] = M));
    let N;
    t[27] !== j || t[28] !== M
        ? ((N = (0, h.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [k, j, M],
          })),
          (t[27] = j),
          (t[28] = M),
          (t[29] = N))
        : (N = t[29]);
    let P;
    t[30] === g
        ? (P = t[31])
        : ((P = (e) => g.setData(`is_required`, e === !0)),
          (t[30] = g),
          (t[31] = P));
    let F;
    t[32] !== g.data.is_required || t[33] !== P
        ? ((F = (0, h.jsx)(f, {
              id: `doc-req`,
              checked: g.data.is_required,
              onCheckedChange: P,
          })),
          (t[32] = g.data.is_required),
          (t[33] = P),
          (t[34] = F))
        : (F = t[34]);
    let I;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, h.jsx)(p, { htmlFor: `doc-req`, children: `Required` })),
          (t[35] = I))
        : (I = t[35]);
    let L;
    t[36] === F
        ? (L = t[37])
        : ((L = (0, h.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [F, I],
          })),
          (t[36] = F),
          (t[37] = L));
    let R;
    t[38] === g
        ? (R = t[39])
        : ((R = (e) => g.setData(`requires_expiry`, e === !0)),
          (t[38] = g),
          (t[39] = R));
    let z;
    t[40] !== g.data.requires_expiry || t[41] !== R
        ? ((z = (0, h.jsx)(f, {
              id: `doc-exp`,
              checked: g.data.requires_expiry,
              onCheckedChange: R,
          })),
          (t[40] = g.data.requires_expiry),
          (t[41] = R),
          (t[42] = z))
        : (z = t[42]);
    let B;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, h.jsx)(p, {
              htmlFor: `doc-exp`,
              children: `Requires expiry date`,
          })),
          (t[43] = B))
        : (B = t[43]);
    let V;
    t[44] === z
        ? (V = t[45])
        : ((V = (0, h.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [z, B],
          })),
          (t[44] = z),
          (t[45] = V));
    let H;
    t[46] === _
        ? (H = t[47])
        : ((H = _ ? (0, h.jsx)(r, {}) : (0, h.jsx)(n, {})),
          (t[46] = _),
          (t[47] = H));
    let U = _ ? `Save Changes` : `Add Document Type`,
        W;
    t[48] !== g.processing || t[49] !== H || t[50] !== U
        ? ((W = (0, h.jsx)(i, {
              type: `submit`,
              loading: g.processing,
              icon: H,
              className: `w-full`,
              children: U,
          })),
          (t[48] = g.processing),
          (t[49] = H),
          (t[50] = U),
          (t[51] = W))
        : (W = t[51]);
    let G;
    t[52] !== _ || t[53] !== y
        ? ((G =
              _ &&
              (0, h.jsx)(i, {
                  type: `button`,
                  variant: `destructive`,
                  onClick: y,
                  className: `w-full`,
                  children: `Cancel Editing`,
              })),
          (t[52] = _),
          (t[53] = y),
          (t[54] = G))
        : (G = t[54]);
    let K;
    t[55] !== W || t[56] !== G
        ? ((K = (0, h.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [W, G],
          })),
          (t[55] = W),
          (t[56] = G),
          (t[57] = K))
        : (K = t[57]);
    let q;
    t[58] !== v ||
    t[59] !== N ||
    t[60] !== L ||
    t[61] !== V ||
    t[62] !== K ||
    t[63] !== E ||
    t[64] !== O
        ? ((q = (0, h.jsx)(l, {
              children: (0, h.jsxs)(`form`, {
                  onSubmit: v,
                  className: `space-y-4`,
                  children: [E, O, N, L, V, K],
              }),
          })),
          (t[58] = v),
          (t[59] = N),
          (t[60] = L),
          (t[61] = V),
          (t[62] = K),
          (t[63] = E),
          (t[64] = O),
          (t[65] = q))
        : (q = t[65]);
    let J;
    return (
        t[66] !== q || t[67] !== w
            ? ((J = (0, h.jsxs)(d, {
                  className: `lg:col-span-4`,
                  children: [w, q],
              })),
              (t[66] = q),
              (t[67] = w),
              (t[68] = J))
            : (J = t[68]),
        J
    );
}
export { g as DEFAULT_DOC_TYPE_FORM, _ as DocumentTypeFormPartial };
