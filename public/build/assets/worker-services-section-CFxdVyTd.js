import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './check-DWr137Dt.js';
var r = e(),
    i = t();
function a(e) {
    let t = (0, r.c)(15),
        { services: a, selectedIds: o, onToggle: s } = e,
        c;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, i.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, i.jsx)(`h2`, {
                      className: `text-base font-semibold`,
                      children: `Eligible services`,
                  }),
                  (0, i.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Select the services this worker is qualified to perform.`,
                  }),
              ],
          })),
          (t[0] = c))
        : (c = t[0]);
    let l;
    t[1] === o.length
        ? (l = t[2])
        : ((l = (0, i.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                  c,
                  (0, i.jsxs)(`span`, {
                      className: `text-xs font-medium text-muted-foreground`,
                      children: [o.length, ` selected`],
                  }),
              ],
          })),
          (t[1] = o.length),
          (t[2] = l));
    let u;
    if (t[3] !== s || t[4] !== o || t[5] !== a) {
        let e;
        (t[7] !== s || t[8] !== o
            ? ((e = (e) => {
                  let t = o.includes(e.id);
                  return (0, i.jsxs)(
                      `button`,
                      {
                          type: `button`,
                          onClick: () => s(e.id),
                          className: `flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${t ? `border-primary bg-primary/5 font-medium text-foreground` : `border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground`}`,
                          children: [
                              (0, i.jsx)(`span`, {
                                  className: `truncate`,
                                  children: e.name,
                              }),
                              t &&
                                  (0, i.jsx)(n, {
                                      className: `size-4 shrink-0 text-primary`,
                                  }),
                          ],
                      },
                      e.id,
                  );
              }),
              (t[7] = s),
              (t[8] = o),
              (t[9] = e))
            : (e = t[9]),
            (u = a.map(e)),
            (t[3] = s),
            (t[4] = o),
            (t[5] = a),
            (t[6] = u));
    } else u = t[6];
    let d;
    t[10] === u
        ? (d = t[11])
        : ((d = (0, i.jsx)(`div`, {
              className: `grid gap-2 sm:grid-cols-2 md:grid-cols-3`,
              children: u,
          })),
          (t[10] = u),
          (t[11] = d));
    let f;
    return (
        t[12] !== l || t[13] !== d
            ? ((f = (0, i.jsxs)(`section`, {
                  className: `space-y-4 rounded-xl border bg-card p-6`,
                  children: [l, d],
              })),
              (t[12] = l),
              (t[13] = d),
              (t[14] = f))
            : (f = t[14]),
        f
    );
}
export { a as WorkerServicesSection };
