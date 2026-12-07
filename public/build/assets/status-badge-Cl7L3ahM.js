import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { u as n } from './app-vZQhOQgb.js';
var r = e(),
    i = t(),
    a = {
        active: `border-emerald-200 bg-emerald-50 text-emerald-800`,
        approved: `border-emerald-200 bg-emerald-50 text-emerald-800`,
        completed: `border-emerald-200 bg-emerald-50 text-emerald-800`,
        paid: `border-emerald-200 bg-emerald-50 text-emerald-800`,
        online: `border-emerald-200 bg-emerald-50 text-emerald-800`,
        searching: `border-sky-200 bg-sky-50 text-sky-800`,
        assigned: `border-indigo-200 bg-indigo-50 text-indigo-800`,
        accepted: `border-indigo-200 bg-indigo-50 text-indigo-800`,
        arriving: `border-violet-200 bg-violet-50 text-violet-800`,
        arrived: `border-violet-200 bg-violet-50 text-violet-800`,
        in_progress: `border-blue-200 bg-blue-50 text-blue-800`,
        pending: `border-amber-200 bg-amber-50 text-amber-800`,
        paused: `border-amber-200 bg-amber-50 text-amber-800`,
        rejected: `border-red-200 bg-red-50 text-red-800`,
        blocked: `border-red-200 bg-red-50 text-red-800`,
        suspended: `border-red-200 bg-red-50 text-red-800`,
        cancelled: `border-red-200 bg-red-50 text-red-800`,
        failed: `border-red-200 bg-red-50 text-red-800`,
        disputed: `border-orange-200 bg-orange-50 text-orange-800`,
        expired: `border-slate-200 bg-slate-100 text-slate-700`,
        offline: `border-slate-200 bg-slate-100 text-slate-700`,
    };
function o(e) {
    let t = (0, r.c)(6),
        { status: o } = e,
        s = `capitalize ${a[o] ?? `border-slate-200 bg-slate-100 text-slate-800`}`,
        c;
    if (t[0] !== o) {
        let e;
        (t[2] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = /_/g), (t[2] = e))
            : (e = t[2]),
            (c = o.replace(e, ` `)),
            (t[0] = o),
            (t[1] = c));
    } else c = t[1];
    let l;
    return (
        t[3] !== s || t[4] !== c
            ? ((l = (0, i.jsx)(n, {
                  variant: `outline`,
                  className: s,
                  children: c,
              })),
              (t[3] = s),
              (t[4] = c),
              (t[5] = l))
            : (l = t[5]),
        l
    );
}
export { o as t };
