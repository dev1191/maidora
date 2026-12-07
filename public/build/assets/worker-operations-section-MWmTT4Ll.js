import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-select-DOtIdnTK.js';
var r = e(),
    i = t();
function a(e) {
    let t = (0, r.c)(35),
        { data: a, errors: c, zones: l, compensationPlans: u, onChange: d } = e,
        f;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, i.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, i.jsx)(`h2`, {
                      className: `text-base font-semibold`,
                      children: `Operations & compensation`,
                  }),
                  (0, i.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Assign home zone, initial approval state, and payout tier.`,
                  }),
              ],
          })),
          (t[0] = f))
        : (f = t[0]);
    let p = a.home_zone_id || void 0,
        m;
    t[1] === d
        ? (m = t[2])
        : ((m = (e) => d(`home_zone_id`, e)), (t[1] = d), (t[2] = m));
    let h;
    t[3] === l ? (h = t[4]) : ((h = l.map(s)), (t[3] = l), (t[4] = h));
    let g;
    t[5] !== c.home_zone_id || t[6] !== p || t[7] !== m || t[8] !== h
        ? ((g = (0, i.jsx)(n, {
              id: `worker-zone`,
              label: `Home zone`,
              placeholder: `Select home zone`,
              value: p,
              onValueChange: m,
              options: h,
              error: c.home_zone_id,
          })),
          (t[5] = c.home_zone_id),
          (t[6] = p),
          (t[7] = m),
          (t[8] = h),
          (t[9] = g))
        : (g = t[9]);
    let _ = a.compensation_plan_id || void 0,
        v;
    t[10] === d
        ? (v = t[11])
        : ((v = (e) => d(`compensation_plan_id`, e)), (t[10] = d), (t[11] = v));
    let y;
    t[12] === u ? (y = t[13]) : ((y = u.map(o)), (t[12] = u), (t[13] = y));
    let b;
    t[14] !== _ || t[15] !== v || t[16] !== y
        ? ((b = (0, i.jsx)(n, {
              id: `worker-plan`,
              label: `Compensation plan`,
              placeholder: `Select plan`,
              value: _,
              onValueChange: v,
              options: y,
          })),
          (t[14] = _),
          (t[15] = v),
          (t[16] = y),
          (t[17] = b))
        : (b = t[17]);
    let x;
    t[18] === d
        ? (x = t[19])
        : ((x = (e) => d(`approval_status`, e)), (t[18] = d), (t[19] = x));
    let S;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = [
              { label: `Approved`, value: `approved` },
              { label: `Pending`, value: `pending` },
          ]),
          (t[20] = S))
        : (S = t[20]);
    let C;
    t[21] !== a.approval_status || t[22] !== x
        ? ((C = (0, i.jsx)(n, {
              id: `worker-approval`,
              label: `Approval status`,
              value: a.approval_status,
              onValueChange: x,
              options: S,
          })),
          (t[21] = a.approval_status),
          (t[22] = x),
          (t[23] = C))
        : (C = t[23]);
    let w;
    t[24] === d
        ? (w = t[25])
        : ((w = (e) => d(`availability_status`, e)), (t[24] = d), (t[25] = w));
    let T;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = [
              { label: `Offline`, value: `offline` },
              { label: `Online`, value: `online` },
          ]),
          (t[26] = T))
        : (T = t[26]);
    let E;
    t[27] !== a.availability_status || t[28] !== w
        ? ((E = (0, i.jsx)(n, {
              id: `worker-availability`,
              label: `Initial availability`,
              value: a.availability_status,
              onValueChange: w,
              options: T,
          })),
          (t[27] = a.availability_status),
          (t[28] = w),
          (t[29] = E))
        : (E = t[29]);
    let D;
    return (
        t[30] !== C || t[31] !== E || t[32] !== g || t[33] !== b
            ? ((D = (0, i.jsxs)(`section`, {
                  className: `space-y-4 rounded-xl border bg-card p-6`,
                  children: [
                      f,
                      (0, i.jsxs)(`div`, {
                          className: `grid gap-4 md:grid-cols-2`,
                          children: [g, b, C, E],
                      }),
                  ],
              })),
              (t[30] = C),
              (t[31] = E),
              (t[32] = g),
              (t[33] = b),
              (t[34] = D))
            : (D = t[34]),
        D
    );
}
function o(e) {
    return { label: e.name, value: String(e.id) };
}
function s(e) {
    return { label: e.name, value: String(e.id) };
}
export { a as WorkerOperationsSection };
