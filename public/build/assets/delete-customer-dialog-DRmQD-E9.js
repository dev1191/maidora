import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n } from './dist-BbC2gxNI.js';
import {
    a as r,
    c as i,
    i as a,
    n as o,
    o as s,
    r as c,
    s as l,
    t as u,
} from './alert-dialog-cn8um7ax.js';
import { Kt as d } from './app-vZQhOQgb.js';
var f = e(),
    p = t();
function m(e) {
    let t = (0, f.c)(18),
        { customer: m, onClose: h } = e,
        g;
    t[0] !== m || t[1] !== h
        ? ((g = function () {
              m && n.delete(d.url(m.id), { preserveScroll: !0, onFinish: h });
          }),
          (t[0] = m),
          (t[1] = h),
          (t[2] = g))
        : (g = t[2]);
    let _ = g,
        v = m !== null,
        y;
    t[3] === h
        ? (y = t[4])
        : ((y = (e) => {
              e || h();
          }),
          (t[3] = h),
          (t[4] = y));
    let b;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, p.jsx)(i, { children: `Delete Customer?` })), (t[5] = b))
        : (b = t[5]);
    let x = m?.display_name,
        S;
    t[6] === x
        ? (S = t[7])
        : ((S = (0, p.jsxs)(l, {
              children: [
                  b,
                  (0, p.jsxs)(r, {
                      children: [
                          `Are you sure you want to delete`,
                          ` `,
                          (0, p.jsx)(`span`, {
                              className: `font-medium text-foreground`,
                              children: x,
                          }),
                          `? Customers with existing bookings cannot be deleted.`,
                      ],
                  }),
              ],
          })),
          (t[6] = x),
          (t[7] = S));
    let C;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, p.jsx)(c, { children: `Cancel` })), (t[8] = C))
        : (C = t[8]);
    let w;
    t[9] === _
        ? (w = t[10])
        : ((w = (0, p.jsxs)(s, {
              children: [
                  C,
                  (0, p.jsx)(o, {
                      onClick: _,
                      className: `bg-destructive text-destructive-foreground hover:bg-destructive/90`,
                      children: `Delete`,
                  }),
              ],
          })),
          (t[9] = _),
          (t[10] = w));
    let T;
    t[11] !== S || t[12] !== w
        ? ((T = (0, p.jsxs)(a, { children: [S, w] })),
          (t[11] = S),
          (t[12] = w),
          (t[13] = T))
        : (T = t[13]);
    let E;
    return (
        t[14] !== v || t[15] !== y || t[16] !== T
            ? ((E = (0, p.jsx)(u, { open: v, onOpenChange: y, children: T })),
              (t[14] = v),
              (t[15] = y),
              (t[16] = T),
              (t[17] = E))
            : (E = t[17]),
        E
    );
}
export { m as DeleteCustomerDialog };
