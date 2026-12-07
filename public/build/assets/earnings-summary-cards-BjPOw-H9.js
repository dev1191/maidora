import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { a as n, i as r, n as i, t as a } from './card-yu7HIpAT.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(27),
        { summary: n, formatMinor: r } = e,
        i;
    t[0] !== r || t[1] !== n.gross_minor
        ? ((i = r(n.gross_minor, `INR`)),
          (t[0] = r),
          (t[1] = n.gross_minor),
          (t[2] = i))
        : (i = t[2]);
    let a;
    t[3] === i
        ? (a = t[4])
        : ((a = { title: `Gross Earnings`, value: i }), (t[3] = i), (t[4] = a));
    let c;
    t[5] !== r || t[6] !== n.reversal_minor
        ? ((c = r(n.reversal_minor, `INR`)),
          (t[5] = r),
          (t[6] = n.reversal_minor),
          (t[7] = c))
        : (c = t[7]);
    let u;
    t[8] === c
        ? (u = t[9])
        : ((u = { title: `Reversals / Deductions`, value: c }),
          (t[8] = c),
          (t[9] = u));
    let d;
    t[10] !== r || t[11] !== n.net_minor
        ? ((d = r(n.net_minor, `INR`)),
          (t[10] = r),
          (t[11] = n.net_minor),
          (t[12] = d))
        : (d = t[12]);
    let f;
    t[13] === d
        ? (f = t[14])
        : ((f = { title: `Net Payable`, value: d }), (t[13] = d), (t[14] = f));
    let p;
    t[15] !== r || t[16] !== n.paid_minor
        ? ((p = r(n.paid_minor, `INR`)),
          (t[15] = r),
          (t[16] = n.paid_minor),
          (t[17] = p))
        : (p = t[17]);
    let m;
    t[18] === p
        ? (m = t[19])
        : ((m = { title: `Paid Out`, value: p }), (t[18] = p), (t[19] = m));
    let h;
    t[20] !== a || t[21] !== u || t[22] !== f || t[23] !== m
        ? ((h = [a, u, f, m]),
          (t[20] = a),
          (t[21] = u),
          (t[22] = f),
          (t[23] = m),
          (t[24] = h))
        : (h = t[24]);
    let g = h,
        _;
    return (
        t[25] === g
            ? (_ = t[26])
            : ((_ = (0, s.jsx)(`div`, {
                  className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
                  children: g.map(l),
              })),
              (t[25] = g),
              (t[26] = _)),
        _
    );
}
function l(e) {
    return (0, s.jsxs)(
        a,
        {
            children: [
                (0, s.jsx)(r, {
                    className: `pb-2`,
                    children: (0, s.jsx)(n, {
                        className: `text-sm font-medium text-muted-foreground`,
                        children: e.title,
                    }),
                }),
                (0, s.jsx)(i, {
                    children: (0, s.jsx)(`div`, {
                        className: `text-2xl font-bold`,
                        children: e.value,
                    }),
                }),
            ],
        },
        e.title,
    );
}
export { c as EarningsSummaryCards };
