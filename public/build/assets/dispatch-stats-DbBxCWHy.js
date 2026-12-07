import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { a as n, i as r, n as i, t as a } from './card-yu7HIpAT.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(17),
        { stats: c } = e,
        l;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, s.jsx)(r, {
              className: `pb-2`,
              children: (0, s.jsx)(n, {
                  className: `text-sm font-medium text-muted-foreground`,
                  children: `Searching`,
              }),
          })),
          (t[0] = l))
        : (l = t[0]);
    let u;
    t[1] === c.searching
        ? (u = t[2])
        : ((u = (0, s.jsxs)(a, {
              children: [
                  l,
                  (0, s.jsx)(i, {
                      className: `text-2xl font-semibold tabular-nums`,
                      children: c.searching,
                  }),
              ],
          })),
          (t[1] = c.searching),
          (t[2] = u));
    let d;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, s.jsx)(r, {
              className: `pb-2`,
              children: (0, s.jsx)(n, {
                  className: `text-sm font-medium text-muted-foreground`,
                  children: `Failed Dispatch`,
              }),
          })),
          (t[3] = d))
        : (d = t[3]);
    let f;
    t[4] === c.failed
        ? (f = t[5])
        : ((f = (0, s.jsxs)(a, {
              children: [
                  d,
                  (0, s.jsx)(i, {
                      className: `text-2xl font-semibold tabular-nums`,
                      children: c.failed,
                  }),
              ],
          })),
          (t[4] = c.failed),
          (t[5] = f));
    let p;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, s.jsx)(r, {
              className: `pb-2`,
              children: (0, s.jsx)(n, {
                  className: `text-sm font-medium text-muted-foreground`,
                  children: `In Flight`,
              }),
          })),
          (t[6] = p))
        : (p = t[6]);
    let m;
    t[7] === c.in_flight
        ? (m = t[8])
        : ((m = (0, s.jsxs)(a, {
              children: [
                  p,
                  (0, s.jsx)(i, {
                      className: `text-2xl font-semibold tabular-nums`,
                      children: c.in_flight,
                  }),
              ],
          })),
          (t[7] = c.in_flight),
          (t[8] = m));
    let h;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, s.jsx)(r, {
              className: `pb-2`,
              children: (0, s.jsx)(n, {
                  className: `text-sm font-medium text-muted-foreground`,
                  children: `Online Workers`,
              }),
          })),
          (t[9] = h))
        : (h = t[9]);
    let g;
    t[10] === c.online_workers
        ? (g = t[11])
        : ((g = (0, s.jsxs)(a, {
              children: [
                  h,
                  (0, s.jsx)(i, {
                      className: `text-2xl font-semibold tabular-nums`,
                      children: c.online_workers,
                  }),
              ],
          })),
          (t[10] = c.online_workers),
          (t[11] = g));
    let _;
    return (
        t[12] !== u || t[13] !== f || t[14] !== m || t[15] !== g
            ? ((_ = (0, s.jsxs)(`div`, {
                  className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
                  children: [u, f, m, g],
              })),
              (t[12] = u),
              (t[13] = f),
              (t[14] = m),
              (t[15] = g),
              (t[16] = _))
            : (_ = t[16]),
        _
    );
}
export { c as DispatchStats };
