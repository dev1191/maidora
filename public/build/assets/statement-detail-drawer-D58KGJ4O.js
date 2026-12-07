import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-drawer-CddNoVCO.js';
var r = e(),
    i = t();
function a(e) {
    let t = (0, r.c)(47),
        { statement: a, onClose: o, formatMinor: s } = e;
    if (!a) return null;
    let c;
    t[0] === o
        ? (c = t[1])
        : ((c = (e) => {
              e || o();
          }),
          (t[0] = o),
          (t[1] = c));
    let l = `${a.worker_name} — ${a.earning_date}`,
        u;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, i.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Gross`,
          })),
          (t[2] = u))
        : (u = t[2]);
    let d;
    t[3] !== s || t[4] !== a.currency || t[5] !== a.gross_minor
        ? ((d = s(a.gross_minor, a.currency)),
          (t[3] = s),
          (t[4] = a.currency),
          (t[5] = a.gross_minor),
          (t[6] = d))
        : (d = t[6]);
    let f;
    t[7] === d
        ? (f = t[8])
        : ((f = (0, i.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [
                  u,
                  (0, i.jsx)(`dd`, { className: `font-medium`, children: d }),
              ],
          })),
          (t[7] = d),
          (t[8] = f));
    let p;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, i.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Reversals`,
          })),
          (t[9] = p))
        : (p = t[9]);
    let m;
    t[10] !== s || t[11] !== a.currency || t[12] !== a.reversal_minor
        ? ((m = s(a.reversal_minor, a.currency)),
          (t[10] = s),
          (t[11] = a.currency),
          (t[12] = a.reversal_minor),
          (t[13] = m))
        : (m = t[13]);
    let h;
    t[14] === m
        ? (h = t[15])
        : ((h = (0, i.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [
                  p,
                  (0, i.jsx)(`dd`, { className: `font-medium`, children: m }),
              ],
          })),
          (t[14] = m),
          (t[15] = h));
    let g;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, i.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Net`,
          })),
          (t[16] = g))
        : (g = t[16]);
    let _;
    t[17] !== s || t[18] !== a.currency || t[19] !== a.net_minor
        ? ((_ = s(a.net_minor, a.currency)),
          (t[17] = s),
          (t[18] = a.currency),
          (t[19] = a.net_minor),
          (t[20] = _))
        : (_ = t[20]);
    let v;
    t[21] === _
        ? (v = t[22])
        : ((v = (0, i.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [
                  g,
                  (0, i.jsx)(`dd`, { className: `font-semibold`, children: _ }),
              ],
          })),
          (t[21] = _),
          (t[22] = v));
    let y;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, i.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Available`,
          })),
          (t[23] = y))
        : (y = t[23]);
    let b;
    t[24] !== s || t[25] !== a.available_minor || t[26] !== a.currency
        ? ((b = s(a.available_minor, a.currency)),
          (t[24] = s),
          (t[25] = a.available_minor),
          (t[26] = a.currency),
          (t[27] = b))
        : (b = t[27]);
    let x;
    t[28] === b
        ? (x = t[29])
        : ((x = (0, i.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [y, (0, i.jsx)(`dd`, { children: b })],
          })),
          (t[28] = b),
          (t[29] = x));
    let S;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, i.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Paid`,
          })),
          (t[30] = S))
        : (S = t[30]);
    let C;
    t[31] !== s || t[32] !== a.currency || t[33] !== a.paid_minor
        ? ((C = s(a.paid_minor, a.currency)),
          (t[31] = s),
          (t[32] = a.currency),
          (t[33] = a.paid_minor),
          (t[34] = C))
        : (C = t[34]);
    let w;
    t[35] === C
        ? (w = t[36])
        : ((w = (0, i.jsxs)(`div`, {
              className: `flex justify-between`,
              children: [S, (0, i.jsx)(`dd`, { children: C })],
          })),
          (t[35] = C),
          (t[36] = w));
    let T;
    t[37] !== v || t[38] !== x || t[39] !== w || t[40] !== f || t[41] !== h
        ? ((T = (0, i.jsxs)(`dl`, {
              className: `space-y-3 text-sm`,
              children: [f, h, v, x, w],
          })),
          (t[37] = v),
          (t[38] = x),
          (t[39] = w),
          (t[40] = f),
          (t[41] = h),
          (t[42] = T))
        : (T = t[42]);
    let E;
    return (
        t[43] !== c || t[44] !== T || t[45] !== l
            ? ((E = (0, i.jsx)(n, {
                  open: !0,
                  onOpenChange: c,
                  title: l,
                  description: `Daily statement breakdown`,
                  children: T,
              })),
              (t[43] = c),
              (t[44] = T),
              (t[45] = l),
              (t[46] = E))
            : (E = t[46]),
        E
    );
}
export { a as StatementDetailDrawer };
