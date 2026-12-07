import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a, r as o } from './dist-BbC2gxNI.js';
import { t as s } from './status-badge-Cl7L3ahM.js';
import { t as c } from './app-button-DAWzg1RC.js';
import { t as l } from './app-datatable-CymFPG7E.js';
import { t as u } from './app-input-ZmafDdP4.js';
import { t as d } from './app-select-DOtIdnTK.js';
import { Gt as f, Ut as p, u as m } from './app-vZQhOQgb.js';
import { a as h, i as ee, n as g, t as _ } from './card-yu7HIpAT.js';
var v = t(),
    y = e(n(), 1),
    b = r();
function x(e) {
    let t = (0, v.c)(36),
        { bookings: n, zones: r, filters: o } = e,
        [s, f] = (0, y.useState)(o.search),
        [m, x] = (0, y.useState)(o.status),
        [j, M] = (0, y.useState)(o.booking_type),
        [N, te] = (0, y.useState)(o.zone_id),
        P;
    t[0] !== j || t[1] !== s || t[2] !== m || t[3] !== N
        ? ((P = function (e) {
              (e.preventDefault(),
                  i.get(
                      p().url,
                      { search: s, status: m, booking_type: j, zone_id: N },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[0] = j),
          (t[1] = s),
          (t[2] = m),
          (t[3] = N),
          (t[4] = P))
        : (P = t[4]);
    let F = P,
        I;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = [
              { accessorKey: `booking_number`, header: `Booking #`, cell: A },
              { accessorKey: `customer_name`, header: `Customer`, cell: k },
              { accessorKey: `zone_name`, header: `Zone`, cell: O },
              { accessorKey: `booking_type`, header: `Type`, cell: D },
              { accessorKey: `status`, header: `Status`, cell: E },
              { accessorKey: `payment_status`, header: `Payment`, cell: T },
              { accessorKey: `total_amount`, header: `Total`, cell: w },
              { id: `actions`, header: ``, cell: C },
          ]),
          (t[5] = I))
        : (I = t[5]);
    let L = I,
        R;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, b.jsx)(a, { title: `Bookings` })), (t[6] = R))
        : (R = t[6]);
    let z;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, b.jsxs)(`div`, {
              children: [
                  (0, b.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Bookings`,
                  }),
                  (0, b.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Monitor instant and scheduled bookings across service zones.`,
                  }),
              ],
          })),
          (t[7] = z))
        : (z = t[7]);
    let B;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, b.jsx)(h, { children: `Booking Queue` })), (t[8] = B))
        : (B = t[8]);
    let V;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = (e) => f(e.target.value)), (t[9] = V))
        : (V = t[9]);
    let H;
    t[10] === s
        ? (H = t[11])
        : ((H = (0, b.jsx)(`div`, {
              className: `w-60`,
              children: (0, b.jsx)(u, {
                  placeholder: `Booking # or customer...`,
                  value: s,
                  onChange: V,
              }),
          })),
          (t[10] = s),
          (t[11] = H));
    let U;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = [
              { value: ``, label: `All statuses` },
              { value: `pending`, label: `Pending` },
              { value: `searching`, label: `Searching` },
              { value: `assigned`, label: `Assigned` },
              { value: `accepted`, label: `Accepted` },
              { value: `in_progress`, label: `In Progress` },
              { value: `completed`, label: `Completed` },
              { value: `cancelled`, label: `Cancelled` },
          ]),
          (t[12] = U))
        : (U = t[12]);
    let W;
    t[13] === m
        ? (W = t[14])
        : ((W = (0, b.jsx)(`div`, {
              className: `w-44`,
              children: (0, b.jsx)(d, {
                  value: m,
                  onValueChange: x,
                  options: U,
              }),
          })),
          (t[13] = m),
          (t[14] = W));
    let G;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = [
              { value: ``, label: `All types` },
              { value: `instant`, label: `Instant` },
              { value: `scheduled`, label: `Scheduled` },
          ]),
          (t[15] = G))
        : (G = t[15]);
    let K;
    t[16] === j
        ? (K = t[17])
        : ((K = (0, b.jsx)(`div`, {
              className: `w-40`,
              children: (0, b.jsx)(d, {
                  value: j,
                  onValueChange: M,
                  options: G,
              }),
          })),
          (t[16] = j),
          (t[17] = K));
    let q;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((q = { value: ``, label: `All zones` }), (t[18] = q))
        : (q = t[18]);
    let J;
    t[19] === r
        ? (J = t[20])
        : ((J = [q, ...r.map(S)]), (t[19] = r), (t[20] = J));
    let Y;
    t[21] !== J || t[22] !== N
        ? ((Y = (0, b.jsx)(`div`, {
              className: `w-44`,
              children: (0, b.jsx)(d, {
                  value: N,
                  onValueChange: te,
                  options: J,
              }),
          })),
          (t[21] = J),
          (t[22] = N),
          (t[23] = Y))
        : (Y = t[23]);
    let X;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, b.jsx)(c, {
              type: `submit`,
              size: `sm`,
              children: `Filter`,
          })),
          (t[24] = X))
        : (X = t[24]);
    let Z;
    t[25] !== F || t[26] !== K || t[27] !== Y || t[28] !== H || t[29] !== W
        ? ((Z = (0, b.jsxs)(ee, {
              children: [
                  B,
                  (0, b.jsxs)(`form`, {
                      onSubmit: F,
                      className: `mt-2 flex flex-wrap items-end gap-2`,
                      children: [H, W, K, Y, X],
                  }),
              ],
          })),
          (t[25] = F),
          (t[26] = K),
          (t[27] = Y),
          (t[28] = H),
          (t[29] = W),
          (t[30] = Z))
        : (Z = t[30]);
    let Q;
    t[31] === n
        ? (Q = t[32])
        : ((Q = (0, b.jsx)(g, {
              children: (0, b.jsx)(l, {
                  columns: L,
                  data: n.data,
                  paginated: n,
              }),
          })),
          (t[31] = n),
          (t[32] = Q));
    let $;
    return (
        t[33] !== Z || t[34] !== Q
            ? (($ = (0, b.jsxs)(b.Fragment, {
                  children: [
                      R,
                      (0, b.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [z, (0, b.jsxs)(_, { children: [Z, Q] })],
                      }),
                  ],
              })),
              (t[33] = Z),
              (t[34] = Q),
              (t[35] = $))
            : ($ = t[35]),
        $
    );
}
function S(e) {
    return { value: String(e.id), label: e.name };
}
function C(e) {
    let { row: t } = e;
    return (0, b.jsx)(`div`, {
        className: `text-right`,
        children: (0, b.jsx)(c, {
            asChild: !0,
            size: `sm`,
            variant: `outline`,
            children: (0, b.jsx)(o, {
                href: f(t.original.id),
                children: `View`,
            }),
        }),
    });
}
function w(e) {
    let { row: t } = e;
    return (0, b.jsxs)(`span`, {
        className: `font-medium tabular-nums`,
        children: [
            t.original.currency,
            ` `,
            t.original.total_amount.toFixed(2),
        ],
    });
}
function T(e) {
    let { row: t } = e;
    return (0, b.jsx)(s, { status: t.original.payment_status });
}
function E(e) {
    let { row: t } = e;
    return (0, b.jsx)(s, { status: t.original.status });
}
function D(e) {
    let { row: t } = e;
    return (0, b.jsx)(m, {
        variant: `outline`,
        className: `capitalize`,
        children: t.original.booking_type.replace(`_`, ` `),
    });
}
function O(e) {
    let { row: t } = e;
    return t.original.zone_name ?? `—`;
}
function k(e) {
    let { row: t } = e;
    return (0, b.jsxs)(`div`, {
        children: [
            (0, b.jsx)(`div`, {
                className: `font-medium`,
                children: t.original.customer_name,
            }),
            t.original.customer_phone &&
                (0, b.jsx)(`div`, {
                    className: `text-xs text-muted-foreground`,
                    children: t.original.customer_phone,
                }),
        ],
    });
}
function A(e) {
    let { row: t } = e;
    return (0, b.jsx)(o, {
        href: f(t.original.id),
        className: `font-medium text-primary hover:underline`,
        children: t.original.booking_number,
    });
}
export { x as default };
