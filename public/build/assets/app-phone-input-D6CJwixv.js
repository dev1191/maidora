import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { t as a } from './label-DpFyToQa.js';
import { t as o } from './phone-input-DaV-2HC6.js';
import { t as s } from './utils-eYyV2iIu.js';
var c = t(),
    l = e(n(), 1),
    u = r();
function d(e) {
    let t = (0, c.c)(27),
        n,
        r,
        d,
        f,
        p,
        m,
        h;
    t[0] === e
        ? ((n = t[1]),
          (r = t[2]),
          (d = t[3]),
          (f = t[4]),
          (p = t[5]),
          (m = t[6]),
          (h = t[7]))
        : (({
              id: f,
              label: p,
              error: d,
              containerClassName: r,
              labelClassName: m,
              className: n,
              ...h
          } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = d),
          (t[4] = f),
          (t[5] = p),
          (t[6] = m),
          (t[7] = h));
    let g = (0, l.useId)(),
        _ = f ?? h.name ?? g,
        v;
    t[8] === r
        ? (v = t[9])
        : ((v = s(`grid gap-2`, r)), (t[8] = r), (t[9] = v));
    let y;
    t[10] !== _ || t[11] !== p || t[12] !== m
        ? ((y =
              p != null &&
              (0, u.jsx)(a, { htmlFor: _, className: m, children: p })),
          (t[10] = _),
          (t[11] = p),
          (t[12] = m),
          (t[13] = y))
        : (y = t[13]);
    let b;
    t[14] === n
        ? (b = t[15])
        : ((b = s(`h-10 rounded-[10px]`, n)), (t[14] = n), (t[15] = b));
    let x;
    t[16] !== _ || t[17] !== h || t[18] !== b
        ? ((x = (0, u.jsx)(o, { id: _, className: b, ...h })),
          (t[16] = _),
          (t[17] = h),
          (t[18] = b),
          (t[19] = x))
        : (x = t[19]);
    let S;
    t[20] === d
        ? (S = t[21])
        : ((S = (0, u.jsx)(i, { message: d })), (t[20] = d), (t[21] = S));
    let C;
    return (
        t[22] !== v || t[23] !== y || t[24] !== x || t[25] !== S
            ? ((C = (0, u.jsxs)(`div`, { className: v, children: [y, x, S] })),
              (t[22] = v),
              (t[23] = y),
              (t[24] = x),
              (t[25] = S),
              (t[26] = C))
            : (C = t[26]),
        C
    );
}
export { d as t };
