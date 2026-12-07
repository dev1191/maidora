import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a } from './dist-BbC2gxNI.js';
import { t as o } from './app-datatable-CymFPG7E.js';
import { t as s } from './button-CA1PmE-k.js';
import { a as c, i as l, n as u, t as d } from './card-yu7HIpAT.js';
import { Tn as f, d as p, qt as m } from './app-vZQhOQgb.js';
import { getCustomerColumns as h } from './customer-columns-BT6sBOYI.js';
import { DeleteCustomerDialog as g } from './delete-customer-dialog-DRmQD-E9.js';
import { EditCustomerDrawer as _ } from './edit-customer-drawer-hMqvLT8w.js';
var v = t(),
    y = e(n(), 1),
    b = r();
function x(e) {
    let t = (0, v.c)(35),
        { customers: n, filters: r } = e,
        [p, x] = (0, y.useState)(r.search),
        [S, C] = (0, y.useState)(r.status),
        [w, T] = (0, y.useState)(null),
        [E, D] = (0, y.useState)(null),
        O;
    t[0] !== p || t[1] !== S
        ? ((O = function (e) {
              (e.preventDefault(),
                  i.get(
                      m().url,
                      { search: p, status: S },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[0] = p),
          (t[1] = S),
          (t[2] = O))
        : (O = t[2]);
    let k = O,
        A;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = h({ onEdit: T, onDelete: D })), (t[3] = A))
        : (A = t[3]);
    let j = A,
        M;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, b.jsx)(a, { title: `Customers` })), (t[4] = M))
        : (M = t[4]);
    let N;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, b.jsxs)(`div`, {
              children: [
                  (0, b.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Customers`,
                  }),
                  (0, b.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Staff view of customer accounts and saved service addresses.`,
                  }),
              ],
          })),
          (t[5] = N))
        : (N = t[5]);
    let P;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, b.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [
                  N,
                  (0, b.jsx)(s, {
                      variant: `outline`,
                      asChild: !0,
                      children: (0, b.jsx)(`a`, {
                          href: `/admin/customers/export`,
                          children: `Export Excel`,
                      }),
                  }),
              ],
          })),
          (t[6] = P))
        : (P = t[6]);
    let F;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, b.jsx)(l, {
              children: (0, b.jsx)(c, { children: `Customer Directory` }),
          })),
          (t[7] = F))
        : (F = t[7]);
    let I;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (e) => x(e.target.value)), (t[8] = I))
        : (I = t[8]);
    let L;
    t[9] === p
        ? (L = t[10])
        : ((L = (0, b.jsx)(f, {
              placeholder: `Search name, phone, email...`,
              value: p,
              onChange: I,
              className: `h-9 w-64`,
          })),
          (t[9] = p),
          (t[10] = L));
    let R;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (e) => C(e.target.value)), (t[11] = R))
        : (R = t[11]);
    let z, B, V;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, b.jsx)(`option`, { value: ``, children: `All statuses` })),
          (B = (0, b.jsx)(`option`, { value: `active`, children: `active` })),
          (V = (0, b.jsx)(`option`, { value: `blocked`, children: `blocked` })),
          (t[12] = z),
          (t[13] = B),
          (t[14] = V))
        : ((z = t[12]), (B = t[13]), (V = t[14]));
    let H;
    t[15] === S
        ? (H = t[16])
        : ((H = (0, b.jsxs)(`select`, {
              value: S,
              onChange: R,
              className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
              children: [z, B, V],
          })),
          (t[15] = S),
          (t[16] = H));
    let U;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, b.jsx)(s, {
              type: `submit`,
              size: `sm`,
              variant: `secondary`,
              children: `Filter`,
          })),
          (t[17] = U))
        : (U = t[17]);
    let W;
    t[18] !== k || t[19] !== H || t[20] !== L
        ? ((W = (0, b.jsxs)(`form`, {
              onSubmit: k,
              className: `flex flex-wrap items-center gap-2`,
              children: [L, H, U],
          })),
          (t[18] = k),
          (t[19] = H),
          (t[20] = L),
          (t[21] = W))
        : (W = t[21]);
    let G;
    t[22] !== n || t[23] !== W
        ? ((G = (0, b.jsxs)(`div`, {
              className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
              children: [
                  P,
                  (0, b.jsxs)(d, {
                      children: [
                          F,
                          (0, b.jsx)(u, {
                              children: (0, b.jsx)(o, {
                                  columns: j,
                                  data: n.data,
                                  paginated: n,
                                  showColumnToggle: !0,
                                  emptyMessage: `No customers found.`,
                                  toolbar: W,
                              }),
                          }),
                      ],
                  }),
              ],
          })),
          (t[22] = n),
          (t[23] = W),
          (t[24] = G))
        : (G = t[24]);
    let K;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = () => T(null)), (t[25] = K))
        : (K = t[25]);
    let q;
    t[26] === w
        ? (q = t[27])
        : ((q = (0, b.jsx)(_, { customer: w, onClose: K })),
          (t[26] = w),
          (t[27] = q));
    let J;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = () => D(null)), (t[28] = J))
        : (J = t[28]);
    let Y;
    t[29] === E
        ? (Y = t[30])
        : ((Y = (0, b.jsx)(g, { customer: E, onClose: J })),
          (t[29] = E),
          (t[30] = Y));
    let X;
    return (
        t[31] !== G || t[32] !== q || t[33] !== Y
            ? ((X = (0, b.jsxs)(b.Fragment, { children: [M, G, q, Y] })),
              (t[31] = G),
              (t[32] = q),
              (t[33] = Y),
              (t[34] = X))
            : (X = t[34]),
        X
    );
}
x.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: p() },
        { title: `Customers`, href: m() },
    ],
};
export { x as default };
