import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as ee, n as te, o as ne } from './dist-BbC2gxNI.js';
import { t as re } from './status-badge-Cl7L3ahM.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { t as ie } from './data-table-pagination-Bin332nW.js';
import { t as ae } from './app-button-DAWzg1RC.js';
import {
    M as oe,
    N as se,
    Tn as a,
    d as ce,
    j as le,
    u as o,
} from './app-vZQhOQgb.js';
import { t as ue } from './button-CA1PmE-k.js';
import {
    a as de,
    i as fe,
    n as pe,
    r as me,
    t as he,
} from './card-yu7HIpAT.js';
import { t as s } from './label-DpFyToQa.js';
import { t as ge } from './phone-input-DaV-2HC6.js';
var _e = t(),
    ve = e(n(), 1),
    c = r();
function ye(e) {
    let t = (0, _e.c)(126),
        { staff: n, roles: r, filters: ce } = e,
        [o, ye] = (0, ve.useState)(ce.search),
        [l, we] = (0, ve.useState)(ce.role),
        [u, Te] = (0, ve.useState)(null),
        Ee = r[0] ?? `operations_manager`,
        De;
    t[0] === Ee
        ? (De = t[1])
        : ((De = { name: ``, email: ``, phone: ``, password: ``, role: Ee }),
          (t[0] = Ee),
          (t[1] = De));
    let d = ne(De),
        Oe = r[0] ?? `operations_manager`,
        ke;
    t[2] === Oe
        ? (ke = t[3])
        : ((ke = { name: ``, role: Oe, status: `active` }),
          (t[2] = Oe),
          (t[3] = ke));
    let f = ne(ke),
        Ae;
    t[4] !== l || t[5] !== o
        ? ((Ae = function (e) {
              (e.preventDefault(),
                  ee.get(
                      le().url,
                      { search: o, role: l },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[4] = l),
          (t[5] = o),
          (t[6] = Ae))
        : (Ae = t[6]);
    let je = Ae,
        Me;
    t[7] === d
        ? (Me = t[8])
        : ((Me = function (e) {
              (e.preventDefault(),
                  d.post(oe().url, {
                      preserveScroll: !0,
                      onSuccess: () => d.reset(),
                  }));
          }),
          (t[7] = d),
          (t[8] = Me));
    let Ne = Me,
        p;
    t[9] !== f || t[10] !== r[0]
        ? ((p = function (e) {
              (Te(e),
                  f.setData({
                      name: e.name ?? ``,
                      role: e.roles[0] ?? r[0] ?? `operations_manager`,
                      status: e.status,
                  }));
          }),
          (t[9] = f),
          (t[10] = r[0]),
          (t[11] = p))
        : (p = t[11]);
    let m = p,
        h;
    t[12] !== f || t[13] !== u
        ? ((h = function (e) {
              (e.preventDefault(),
                  u &&
                      f.patch(se.url(u.id), {
                          preserveScroll: !0,
                          onSuccess: () => Te(null),
                      }));
          }),
          (t[12] = f),
          (t[13] = u),
          (t[14] = h))
        : (h = t[14]);
    let Pe = h,
        g;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, c.jsx)(te, { title: `Team Members Management` })),
          (t[15] = g))
        : (g = t[15]);
    let _;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, c.jsxs)(`div`, {
              children: [
                  (0, c.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Team Members & Access Accounts`,
                  }),
                  (0, c.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Provision team accounts and assign operational roles.`,
                  }),
              ],
          })),
          (t[16] = _))
        : (_ = t[16]);
    let v;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, c.jsxs)(fe, {
              children: [
                  (0, c.jsx)(de, { children: `Add Team Member` }),
                  (0, c.jsx)(me, {
                      children: `Only team accounts can sign in at /admin/login.`,
                  }),
              ],
          })),
          (t[17] = v))
        : (v = t[17]);
    let y;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, c.jsx)(s, {
              htmlFor: `staff-name`,
              children: `Full Name`,
          })),
          (t[18] = y))
        : (y = t[18]);
    let b;
    t[19] === d
        ? (b = t[20])
        : ((b = (e) => d.setData(`name`, e.target.value)),
          (t[19] = d),
          (t[20] = b));
    let x;
    t[21] !== d.data.name || t[22] !== b
        ? ((x = (0, c.jsx)(a, {
              id: `staff-name`,
              value: d.data.name,
              onChange: b,
              required: !0,
          })),
          (t[21] = d.data.name),
          (t[22] = b),
          (t[23] = x))
        : (x = t[23]);
    let S;
    t[24] === d.errors.name
        ? (S = t[25])
        : ((S = (0, c.jsx)(i, { message: d.errors.name })),
          (t[24] = d.errors.name),
          (t[25] = S));
    let C;
    t[26] !== x || t[27] !== S
        ? ((C = (0, c.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [y, x, S],
          })),
          (t[26] = x),
          (t[27] = S),
          (t[28] = C))
        : (C = t[28]);
    let Fe;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Fe = (0, c.jsx)(s, { htmlFor: `staff-email`, children: `Email` })),
          (t[29] = Fe))
        : (Fe = t[29]);
    let w;
    t[30] === d
        ? (w = t[31])
        : ((w = (e) => d.setData(`email`, e.target.value)),
          (t[30] = d),
          (t[31] = w));
    let T;
    t[32] !== d.data.email || t[33] !== w
        ? ((T = (0, c.jsx)(a, {
              id: `staff-email`,
              type: `email`,
              value: d.data.email,
              onChange: w,
              required: !0,
          })),
          (t[32] = d.data.email),
          (t[33] = w),
          (t[34] = T))
        : (T = t[34]);
    let E;
    t[35] === d.errors.email
        ? (E = t[36])
        : ((E = (0, c.jsx)(i, { message: d.errors.email })),
          (t[35] = d.errors.email),
          (t[36] = E));
    let D;
    t[37] !== T || t[38] !== E
        ? ((D = (0, c.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Fe, T, E],
          })),
          (t[37] = T),
          (t[38] = E),
          (t[39] = D))
        : (D = t[39]);
    let Ie;
    t[40] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ie = (0, c.jsx)(s, {
              htmlFor: `staff-phone`,
              children: `Phone (optional)`,
          })),
          (t[40] = Ie))
        : (Ie = t[40]);
    let O;
    t[41] === d
        ? (O = t[42])
        : ((O = (e) => d.setData(`phone`, e)), (t[41] = d), (t[42] = O));
    let k;
    t[43] !== d.data.phone || t[44] !== O
        ? ((k = (0, c.jsx)(ge, {
              id: `staff-phone`,
              value: d.data.phone,
              onChange: O,
          })),
          (t[43] = d.data.phone),
          (t[44] = O),
          (t[45] = k))
        : (k = t[45]);
    let A;
    t[46] === d.errors.phone
        ? (A = t[47])
        : ((A = (0, c.jsx)(i, { message: d.errors.phone })),
          (t[46] = d.errors.phone),
          (t[47] = A));
    let j;
    t[48] !== k || t[49] !== A
        ? ((j = (0, c.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Ie, k, A],
          })),
          (t[48] = k),
          (t[49] = A),
          (t[50] = j))
        : (j = t[50]);
    let M;
    t[51] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, c.jsx)(s, {
              htmlFor: `staff-password`,
              children: `Password`,
          })),
          (t[51] = M))
        : (M = t[51]);
    let N;
    t[52] === d
        ? (N = t[53])
        : ((N = (e) => d.setData(`password`, e.target.value)),
          (t[52] = d),
          (t[53] = N));
    let P;
    t[54] !== d.data.password || t[55] !== N
        ? ((P = (0, c.jsx)(a, {
              id: `staff-password`,
              type: `password`,
              value: d.data.password,
              onChange: N,
              required: !0,
          })),
          (t[54] = d.data.password),
          (t[55] = N),
          (t[56] = P))
        : (P = t[56]);
    let F;
    t[57] === d.errors.password
        ? (F = t[58])
        : ((F = (0, c.jsx)(i, { message: d.errors.password })),
          (t[57] = d.errors.password),
          (t[58] = F));
    let I;
    t[59] !== P || t[60] !== F
        ? ((I = (0, c.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [M, P, F],
          })),
          (t[59] = P),
          (t[60] = F),
          (t[61] = I))
        : (I = t[61]);
    let Le;
    t[62] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = (0, c.jsx)(s, { htmlFor: `staff-role`, children: `Role` })),
          (t[62] = Le))
        : (Le = t[62]);
    let Re = d.data.role,
        L;
    t[63] === d
        ? (L = t[64])
        : ((L = (e) => d.setData(`role`, e.target.value)),
          (t[63] = d),
          (t[64] = L));
    let R;
    t[65] === r ? (R = t[66]) : ((R = r.map(Ce)), (t[65] = r), (t[66] = R));
    let z;
    t[67] !== d.data.role || t[68] !== L || t[69] !== R
        ? ((z = (0, c.jsx)(`select`, {
              id: `staff-role`,
              value: Re,
              onChange: L,
              className: `flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm`,
              children: R,
          })),
          (t[67] = d.data.role),
          (t[68] = L),
          (t[69] = R),
          (t[70] = z))
        : (z = t[70]);
    let B;
    t[71] === d.errors.role
        ? (B = t[72])
        : ((B = (0, c.jsx)(i, { message: d.errors.role })),
          (t[71] = d.errors.role),
          (t[72] = B));
    let V;
    t[73] !== z || t[74] !== B
        ? ((V = (0, c.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Le, z, B],
          })),
          (t[73] = z),
          (t[74] = B),
          (t[75] = V))
        : (V = t[75]);
    let H;
    t[76] === d.processing
        ? (H = t[77])
        : ((H = (0, c.jsx)(ae, {
              type: `submit`,
              loading: d.processing,
              className: `w-full`,
              children: `Create Staff User`,
          })),
          (t[76] = d.processing),
          (t[77] = H));
    let U;
    t[78] !== Ne ||
    t[79] !== C ||
    t[80] !== D ||
    t[81] !== j ||
    t[82] !== I ||
    t[83] !== V ||
    t[84] !== H
        ? ((U = (0, c.jsxs)(he, {
              children: [
                  v,
                  (0, c.jsx)(pe, {
                      children: (0, c.jsxs)(`form`, {
                          onSubmit: Ne,
                          className: `space-y-4`,
                          children: [C, D, j, I, V, H],
                      }),
                  }),
              ],
          })),
          (t[78] = Ne),
          (t[79] = C),
          (t[80] = D),
          (t[81] = j),
          (t[82] = I),
          (t[83] = V),
          (t[84] = H),
          (t[85] = U))
        : (U = t[85]);
    let ze;
    t[86] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ze = (0, c.jsx)(de, { children: `Staff Directory` })), (t[86] = ze))
        : (ze = t[86]);
    let Be;
    t[87] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Be = (e) => ye(e.target.value)), (t[87] = Be))
        : (Be = t[87]);
    let W;
    t[88] === o
        ? (W = t[89])
        : ((W = (0, c.jsx)(a, {
              placeholder: `Search name, email, phone...`,
              value: o,
              onChange: Be,
              className: `max-w-xs`,
          })),
          (t[88] = o),
          (t[89] = W));
    let Ve;
    t[90] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ve = (e) => we(e.target.value)), (t[90] = Ve))
        : (Ve = t[90]);
    let He;
    t[91] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((He = (0, c.jsx)(`option`, { value: ``, children: `All roles` })),
          (t[91] = He))
        : (He = t[91]);
    let G;
    t[92] === r ? (G = t[93]) : ((G = r.map(Se)), (t[92] = r), (t[93] = G));
    let K;
    t[94] !== l || t[95] !== G
        ? ((K = (0, c.jsxs)(`select`, {
              value: l,
              onChange: Ve,
              className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
              children: [He, G],
          })),
          (t[94] = l),
          (t[95] = G),
          (t[96] = K))
        : (K = t[96]);
    let Ue;
    t[97] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ue = (0, c.jsx)(ue, {
              type: `submit`,
              variant: `secondary`,
              size: `sm`,
              children: `Filter`,
          })),
          (t[97] = Ue))
        : (Ue = t[97]);
    let q;
    t[98] !== je || t[99] !== W || t[100] !== K
        ? ((q = (0, c.jsxs)(fe, {
              children: [
                  ze,
                  (0, c.jsxs)(`form`, {
                      onSubmit: je,
                      className: `mt-2 flex flex-wrap gap-2`,
                      children: [W, K, Ue],
                  }),
              ],
          })),
          (t[98] = je),
          (t[99] = W),
          (t[100] = K),
          (t[101] = q))
        : (q = t[101]);
    let J;
    t[102] !== f || t[103] !== u || t[104] !== r || t[105] !== Pe
        ? ((J =
              u &&
              (0, c.jsxs)(`form`, {
                  onSubmit: Pe,
                  className: `mb-4 space-y-3 rounded-lg border bg-muted/40 p-4`,
                  children: [
                      (0, c.jsxs)(`div`, {
                          className: `flex items-center justify-between`,
                          children: [
                              (0, c.jsxs)(`span`, {
                                  className: `text-sm font-semibold`,
                                  children: [`Editing: `, u.email],
                              }),
                              (0, c.jsx)(ue, {
                                  type: `button`,
                                  size: `sm`,
                                  variant: `ghost`,
                                  onClick: () => Te(null),
                                  children: `Cancel`,
                              }),
                          ],
                      }),
                      (0, c.jsxs)(`div`, {
                          className: `grid gap-3 sm:grid-cols-3`,
                          children: [
                              (0, c.jsx)(a, {
                                  value: f.data.name,
                                  onChange: (e) =>
                                      f.setData(`name`, e.target.value),
                                  required: !0,
                              }),
                              (0, c.jsx)(`select`, {
                                  value: f.data.role,
                                  onChange: (e) =>
                                      f.setData(`role`, e.target.value),
                                  className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
                                  children: r.map(xe),
                              }),
                              (0, c.jsxs)(`select`, {
                                  value: f.data.status,
                                  onChange: (e) =>
                                      f.setData(`status`, e.target.value),
                                  className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
                                  children: [
                                      (0, c.jsx)(`option`, {
                                          value: `active`,
                                          children: `active`,
                                      }),
                                      (0, c.jsx)(`option`, {
                                          value: `blocked`,
                                          children: `blocked`,
                                      }),
                                  ],
                              }),
                          ],
                      }),
                      (0, c.jsx)(i, {
                          message: f.errors.role || f.errors.status,
                      }),
                      (0, c.jsx)(ae, {
                          type: `submit`,
                          size: `sm`,
                          loading: f.processing,
                          children: `Save Changes`,
                      }),
                  ],
              })),
          (t[102] = f),
          (t[103] = u),
          (t[104] = r),
          (t[105] = Pe),
          (t[106] = J))
        : (J = t[106]);
    let Y;
    if (t[107] !== m || t[108] !== n.data) {
        let e;
        (t[110] === m
            ? (e = t[111])
            : ((e = (e) =>
                  (0, c.jsxs)(
                      `div`,
                      {
                          className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm`,
                          children: [
                              (0, c.jsxs)(`div`, {
                                  children: [
                                      (0, c.jsx)(`p`, {
                                          className: `font-medium`,
                                          children: e.name,
                                      }),
                                      (0, c.jsxs)(`p`, {
                                          className: `text-xs text-muted-foreground`,
                                          children: [
                                              e.email,
                                              e.phone ? ` · ${e.phone}` : ``,
                                          ],
                                      }),
                                  ],
                              }),
                              (0, c.jsxs)(`div`, {
                                  className: `flex items-center gap-2`,
                                  children: [
                                      e.roles.map(be),
                                      (0, c.jsx)(re, { status: e.status }),
                                      (0, c.jsx)(ue, {
                                          type: `button`,
                                          size: `sm`,
                                          variant: `outline`,
                                          onClick: () => m(e),
                                          children: `Edit`,
                                      }),
                                  ],
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[110] = m),
              (t[111] = e)),
            (Y = n.data.map(e)),
            (t[107] = m),
            (t[108] = n.data),
            (t[109] = Y));
    } else Y = t[109];
    let X;
    t[112] === Y
        ? (X = t[113])
        : ((X = (0, c.jsx)(`div`, { className: `divide-y`, children: Y })),
          (t[112] = Y),
          (t[113] = X));
    let Z;
    t[114] === n
        ? (Z = t[115])
        : ((Z = (0, c.jsx)(ie, { paginated: n })), (t[114] = n), (t[115] = Z));
    let Q;
    t[116] !== J || t[117] !== X || t[118] !== Z
        ? ((Q = (0, c.jsxs)(pe, { children: [J, X, Z] })),
          (t[116] = J),
          (t[117] = X),
          (t[118] = Z),
          (t[119] = Q))
        : (Q = t[119]);
    let $;
    t[120] !== q || t[121] !== Q
        ? (($ = (0, c.jsxs)(he, {
              className: `lg:col-span-2`,
              children: [q, Q],
          })),
          (t[120] = q),
          (t[121] = Q),
          (t[122] = $))
        : ($ = t[122]);
    let We;
    return (
        t[123] !== U || t[124] !== $
            ? ((We = (0, c.jsxs)(c.Fragment, {
                  children: [
                      g,
                      (0, c.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [
                              _,
                              (0, c.jsxs)(`div`, {
                                  className: `grid gap-6 lg:grid-cols-3`,
                                  children: [U, $],
                              }),
                          ],
                      }),
                  ],
              })),
              (t[123] = U),
              (t[124] = $),
              (t[125] = We))
            : (We = t[125]),
        We
    );
}
function be(e) {
    return (0, c.jsx)(o, { variant: `secondary`, children: e }, e);
}
function xe(e) {
    return (0, c.jsx)(`option`, { value: e, children: e }, e);
}
function Se(e) {
    return (0, c.jsx)(`option`, { value: e, children: e }, e);
}
function Ce(e) {
    return (0, c.jsx)(`option`, { value: e, children: e }, e);
}
ye.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: ce() },
        { title: `Staff`, href: le() },
    ],
};
export { ye as default };
