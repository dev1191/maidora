import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { c as n } from './dist-BbC2gxNI.js';
import { t as r } from './button-CA1PmE-k.js';
import { t as i } from './createLucideIcon-i3ETMZdy.js';
import { t as a } from './utils-eYyV2iIu.js';
var o = i(`LoaderCircle`, [
        [`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }],
    ]),
    s = e(),
    c = t();
function l(e) {
    let t = (0, s.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = a(`size-4 animate-spin`, n)), (t[3] = n), (t[4] = i));
    let l;
    return (
        t[5] !== r || t[6] !== i
            ? ((l = (0, c.jsx)(o, {
                  role: `status`,
                  'aria-label': `Loading`,
                  className: i,
                  ...r,
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = l))
            : (l = t[7]),
        l
    );
}
function u(e) {
    let t = (0, s.c)(42),
        i,
        o,
        u,
        d,
        f,
        p,
        m,
        h,
        g,
        _,
        v,
        y;
    t[0] === e
        ? ((i = t[1]),
          (o = t[2]),
          (u = t[3]),
          (d = t[4]),
          (f = t[5]),
          (p = t[6]),
          (m = t[7]),
          (h = t[8]),
          (g = t[9]),
          (_ = t[10]),
          (v = t[11]),
          (y = t[12]))
        : (({
              children: i,
              loading: h,
              loadingText: f,
              icon: d,
              iconPosition: g,
              disabled: u,
              asChild: _,
              size: m,
              className: o,
              type: y,
              title: v,
              ...p
          } = e),
          (t[0] = e),
          (t[1] = i),
          (t[2] = o),
          (t[3] = u),
          (t[4] = d),
          (t[5] = f),
          (t[6] = p),
          (t[7] = m),
          (t[8] = h),
          (t[9] = g),
          (t[10] = _),
          (t[11] = v),
          (t[12] = y));
    let b = h !== void 0 && h,
        x = g === void 0 ? `left` : g,
        S = _ !== void 0 && _,
        C = n(),
        w;
    t[13] !== C.props?.isDemo || t[14] !== C.url || t[15] !== y
        ? ((w =
              !!C.props?.isDemo &&
              C.url.startsWith(`/admin`) &&
              !C.url.startsWith(`/admin/login`) &&
              y === `submit`),
          (t[13] = C.props?.isDemo),
          (t[14] = C.url),
          (t[15] = y),
          (t[16] = w))
        : (w = t[16]);
    let T = w;
    if (S) {
        let e = u || b || T,
            n = b || void 0,
            a = T ? `Disabled in demo mode` : v,
            s;
        return (
            t[17] !== i ||
            t[18] !== o ||
            t[19] !== p ||
            t[20] !== m ||
            t[21] !== e ||
            t[22] !== n ||
            t[23] !== a
                ? ((s = (0, c.jsx)(r, {
                      asChild: !0,
                      size: m,
                      disabled: e,
                      'aria-busy': n,
                      className: o,
                      title: a,
                      ...p,
                      children: i,
                  })),
                  (t[17] = i),
                  (t[18] = o),
                  (t[19] = p),
                  (t[20] = m),
                  (t[21] = e),
                  (t[22] = n),
                  (t[23] = a),
                  (t[24] = s))
                : (s = t[24]),
            s
        );
    }
    let E = m === `icon`,
        D = b && f !== void 0 ? f : i,
        O = u || b || T,
        k = b || void 0,
        A = T ? `Disabled in demo mode` : v,
        j;
    t[25] === o ? (j = t[26]) : ((j = a(`h-10`, o)), (t[25] = o), (t[26] = j));
    let M;
    t[27] !== D || t[28] !== d || t[29] !== x || t[30] !== E || t[31] !== b
        ? ((M = E
              ? b
                  ? (0, c.jsx)(l, {})
                  : (d ?? D)
              : (0, c.jsxs)(c.Fragment, {
                    children: [
                        x === `left` && (b ? (0, c.jsx)(l, {}) : d),
                        D,
                        x === `right` && (b ? (0, c.jsx)(l, {}) : d),
                    ],
                })),
          (t[27] = D),
          (t[28] = d),
          (t[29] = x),
          (t[30] = E),
          (t[31] = b),
          (t[32] = M))
        : (M = t[32]);
    let N;
    return (
        t[33] !== p ||
        t[34] !== m ||
        t[35] !== O ||
        t[36] !== k ||
        t[37] !== A ||
        t[38] !== j ||
        t[39] !== M ||
        t[40] !== y
            ? ((N = (0, c.jsx)(r, {
                  size: m,
                  type: y,
                  disabled: O,
                  'aria-busy': k,
                  title: A,
                  ...p,
                  className: j,
                  children: M,
              })),
              (t[33] = p),
              (t[34] = m),
              (t[35] = O),
              (t[36] = k),
              (t[37] = A),
              (t[38] = j),
              (t[39] = M),
              (t[40] = y),
              (t[41] = N))
            : (N = t[41]),
        N
    );
}
export { l as n, o as r, u as t };
