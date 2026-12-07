import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { o as n } from './dist-BbC2gxNI.js';
import { t as r } from './app-button-DAWzg1RC.js';
import { t as i } from './app-drawer-CddNoVCO.js';
import { t as a } from './app-input-ZmafDdP4.js';
import { t as o } from './app-select-DOtIdnTK.js';
import { Rt as s } from './app-vZQhOQgb.js';
var c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(39),
        { booking: u, onlineWorkers: f, onClose: p } = e,
        m;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = { worker_id: ``, override_reason: `` }), (t[0] = m))
        : (m = t[0]);
    let h = n(m),
        g;
    t[1] !== u.id || t[2] !== h || t[3] !== p
        ? ((g = function (e) {
              (e.preventDefault(),
                  h.post(s.url(u.id), {
                      preserveScroll: !0,
                      onSuccess: () => {
                          (h.reset(), p());
                      },
                  }));
          }),
          (t[1] = u.id),
          (t[2] = h),
          (t[3] = p),
          (t[4] = g))
        : (g = t[4]);
    let _ = g,
        v;
    t[5] === p
        ? (v = t[6])
        : ((v = (e) => {
              e || p();
          }),
          (t[5] = p),
          (t[6] = v));
    let y = `Manual Assign — #${u.booking_number}`,
        b;
    t[7] === h
        ? (b = t[8])
        : ((b = (e) => h.setData(`worker_id`, e)), (t[7] = h), (t[8] = b));
    let x;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = { value: ``, label: `Select worker...` }), (t[9] = x))
        : (x = t[9]);
    let S;
    t[10] === f
        ? (S = t[11])
        : ((S = [x, ...f.map(d)]), (t[10] = f), (t[11] = S));
    let C;
    t[12] !== h.data.worker_id ||
    t[13] !== h.errors.worker_id ||
    t[14] !== b ||
    t[15] !== S
        ? ((C = (0, l.jsx)(o, {
              label: `Worker`,
              value: h.data.worker_id,
              onValueChange: b,
              options: S,
              error: h.errors.worker_id,
          })),
          (t[12] = h.data.worker_id),
          (t[13] = h.errors.worker_id),
          (t[14] = b),
          (t[15] = S),
          (t[16] = C))
        : (C = t[16]);
    let w;
    t[17] === h
        ? (w = t[18])
        : ((w = (e) => h.setData(`override_reason`, e.target.value)),
          (t[17] = h),
          (t[18] = w));
    let T;
    t[19] !== h.data.override_reason ||
    t[20] !== h.errors.override_reason ||
    t[21] !== w
        ? ((T = (0, l.jsx)(a, {
              id: `override_reason`,
              label: `Override Reason (optional)`,
              value: h.data.override_reason,
              onChange: w,
              placeholder: `Manual ops override`,
              error: h.errors.override_reason,
          })),
          (t[19] = h.data.override_reason),
          (t[20] = h.errors.override_reason),
          (t[21] = w),
          (t[22] = T))
        : (T = t[22]);
    let E;
    t[23] === h.processing
        ? (E = t[24])
        : ((E = (0, l.jsx)(r, {
              type: `submit`,
              size: `sm`,
              disabled: h.processing,
              children: `Confirm Assignment`,
          })),
          (t[23] = h.processing),
          (t[24] = E));
    let D;
    t[25] === p
        ? (D = t[26])
        : ((D = (0, l.jsx)(r, {
              type: `button`,
              size: `sm`,
              variant: `ghost`,
              onClick: p,
              children: `Cancel`,
          })),
          (t[25] = p),
          (t[26] = D));
    let O;
    t[27] !== E || t[28] !== D
        ? ((O = (0, l.jsxs)(`div`, {
              className: `flex items-center gap-2 pt-2`,
              children: [E, D],
          })),
          (t[27] = E),
          (t[28] = D),
          (t[29] = O))
        : (O = t[29]);
    let k;
    t[30] !== _ || t[31] !== T || t[32] !== O || t[33] !== C
        ? ((k = (0, l.jsxs)(`form`, {
              onSubmit: _,
              className: `space-y-4`,
              children: [C, T, O],
          })),
          (t[30] = _),
          (t[31] = T),
          (t[32] = O),
          (t[33] = C),
          (t[34] = k))
        : (k = t[34]);
    let A;
    return (
        t[35] !== k || t[36] !== v || t[37] !== y
            ? ((A = (0, l.jsx)(i, {
                  open: !0,
                  onOpenChange: v,
                  title: y,
                  description: `Select an available worker and optionally provide an override reason.`,
                  children: k,
              })),
              (t[35] = k),
              (t[36] = v),
              (t[37] = y),
              (t[38] = A))
            : (A = t[38]),
        A
    );
}
function d(e) {
    return {
        value: String(e.id),
        label: `${e.display_name} (${e.worker_code}) — ${e.availability_status}`,
    };
}
export { u as ManualAssignCard };
