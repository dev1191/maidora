import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { r as n } from './dist-BbC2gxNI.js';
import { t as r } from './button-CA1PmE-k.js';
var i = e(),
    a = t();
function o(e) {
    let t = (0, i.c)(11),
        { paginated: n } = e;
    if (n.total === 0) return null;
    let r = n.from ?? 0,
        o = n.to ?? 0,
        c;
    t[0] !== n.total || t[1] !== r || t[2] !== o
        ? ((c = (0, a.jsxs)(`p`, {
              className: `text-muted-foreground`,
              children: [
                  `Showing `,
                  r,
                  ` to `,
                  o,
                  ` of`,
                  ` `,
                  n.total,
                  ` results`,
              ],
          })),
          (t[0] = n.total),
          (t[1] = r),
          (t[2] = o),
          (t[3] = c))
        : (c = t[3]);
    let l;
    t[4] === n.links
        ? (l = t[5])
        : ((l = n.links.map(s)), (t[4] = n.links), (t[5] = l));
    let u;
    t[6] === l
        ? (u = t[7])
        : ((u = (0, a.jsx)(`div`, {
              className: `flex flex-wrap gap-1`,
              children: l,
          })),
          (t[6] = l),
          (t[7] = u));
    let d;
    return (
        t[8] !== c || t[9] !== u
            ? ((d = (0, a.jsxs)(`div`, {
                  className: `flex flex-col items-center justify-between gap-3 pt-4 text-sm sm:flex-row`,
                  children: [c, u],
              })),
              (t[8] = c),
              (t[9] = u),
              (t[10] = d))
            : (d = t[10]),
        d
    );
}
function s(e, t) {
    let i = e.label.replace(/&laquo;/g, `«`).replace(/&raquo;/g, `»`);
    return e.url === null
        ? (0, a.jsx)(
              r,
              { variant: `outline`, size: `sm`, disabled: !0, children: i },
              t,
          )
        : (0, a.jsx)(
              r,
              {
                  variant: e.active ? `default` : `outline`,
                  size: `sm`,
                  asChild: !0,
                  children: (0, a.jsx)(n, {
                      href: e.url,
                      preserveScroll: !0,
                      children: i,
                  }),
              },
              t,
          );
}
export { o as t };
