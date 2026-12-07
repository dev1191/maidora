import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a } from './dist-BbC2gxNI.js';
import { t as o } from './app-button-DAWzg1RC.js';
import { t as s } from './app-input-ZmafDdP4.js';
import { t as c } from './app-select-DOtIdnTK.js';
import { ScheduledBookingList as l } from './scheduled-booking-list-DgmpDwnk.js';
import { ScheduledBookingStats as u } from './scheduled-booking-stats-L_BbpIC3.js';
var d = t(),
    f = e(n(), 1),
    p = r();
function m(e) {
    let t = (0, d.c)(27),
        { stats: n, bookings: r, zones: m, filters: g } = e,
        [_, v] = (0, f.useState)(g.search),
        [y, b] = (0, f.useState)(g.zone_id),
        x;
    t[0] !== _ || t[1] !== y
        ? ((x = function (e) {
              (e.preventDefault(),
                  i.get(
                      `/admin/bookings/scheduled`,
                      { search: _, zone_id: y },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[0] = _),
          (t[1] = y),
          (t[2] = x))
        : (x = t[2]);
    let S = x,
        C;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, p.jsx)(a, { title: `Scheduled Bookings` })), (t[3] = C))
        : (C = t[3]);
    let w;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, p.jsxs)(`div`, {
              children: [
                  (0, p.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Scheduled Bookings`,
                  }),
                  (0, p.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Monitor upcoming scheduled visits, assignment status, and zone coverage.`,
                  }),
              ],
          })),
          (t[4] = w))
        : (w = t[4]);
    let T;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, p.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [
                  w,
                  (0, p.jsx)(o, {
                      variant: `outline`,
                      size: `sm`,
                      asChild: !0,
                      children: (0, p.jsx)(`a`, {
                          href: `/admin/bookings/export?booking_type=scheduled`,
                          children: `Export Excel`,
                      }),
                  }),
              ],
          })),
          (t[5] = T))
        : (T = t[5]);
    let E;
    t[6] === n
        ? (E = t[7])
        : ((E = (0, p.jsx)(u, { stats: n })), (t[6] = n), (t[7] = E));
    let D;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (e) => v(e.target.value)), (t[8] = D))
        : (D = t[8]);
    let O;
    t[9] === _
        ? (O = t[10])
        : ((O = (0, p.jsx)(s, {
              containerClassName: `w-full sm:w-64`,
              placeholder: `Search booking # or customer`,
              value: _,
              onChange: D,
          })),
          (t[9] = _),
          (t[10] = O));
    let k = y || void 0,
        A;
    t[11] === m ? (A = t[12]) : ((A = m.map(h)), (t[11] = m), (t[12] = A));
    let j;
    t[13] !== k || t[14] !== A
        ? ((j = (0, p.jsx)(c, {
              containerClassName: `w-full sm:w-52`,
              placeholder: `All zones`,
              value: k,
              onValueChange: b,
              options: A,
          })),
          (t[13] = k),
          (t[14] = A),
          (t[15] = j))
        : (j = t[15]);
    let M;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, p.jsx)(o, {
              type: `submit`,
              variant: `outline`,
              children: `Filter`,
          })),
          (t[16] = M))
        : (M = t[16]);
    let N;
    t[17] !== S || t[18] !== j || t[19] !== O
        ? ((N = (0, p.jsxs)(`form`, {
              onSubmit: S,
              className: `flex flex-wrap items-end gap-3`,
              children: [O, j, M],
          })),
          (t[17] = S),
          (t[18] = j),
          (t[19] = O),
          (t[20] = N))
        : (N = t[20]);
    let P;
    t[21] === r
        ? (P = t[22])
        : ((P = (0, p.jsx)(l, { bookings: r })), (t[21] = r), (t[22] = P));
    let F;
    return (
        t[23] !== N || t[24] !== P || t[25] !== E
            ? ((F = (0, p.jsxs)(p.Fragment, {
                  children: [
                      C,
                      (0, p.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [T, E, N, P],
                      }),
                  ],
              })),
              (t[23] = N),
              (t[24] = P),
              (t[25] = E),
              (t[26] = F))
            : (F = t[26]),
        F
    );
}
function h(e) {
    return { label: e.name, value: String(e.id) };
}
export { m as default };
