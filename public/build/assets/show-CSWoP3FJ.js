import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n } from './dist-BbC2gxNI.js';
var r = e(),
    i = t();
function a(e) {
    let t = (0, r.c)(28),
        { page: a } = e,
        s,
        c,
        l,
        u,
        d;
    if (t[0] !== a.content || t[1] !== a.title || t[2] !== a.updated_at) {
        let e = a.content.split(/\n{2,}/).filter(Boolean);
        (t[8] === a.title
            ? (d = t[9])
            : ((d = (0, i.jsx)(n, { title: a.title })),
              (t[8] = a.title),
              (t[9] = d)),
            (l = `mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6 lg:py-20`));
        let r;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((r = { '--i': 0 }), (t[10] = r))
            : (r = t[10]);
        let f;
        t[11] === a.title
            ? (f = t[12])
            : ((f = (0, i.jsx)(`h1`, {
                  className: `text-[clamp(2rem,3vw,2.75rem)] font-bold text-foreground`,
                  children: a.title,
              })),
              (t[11] = a.title),
              (t[12] = f));
        let p;
        (t[13] === a.updated_at
            ? (p = t[14])
            : ((p =
                  a.updated_at &&
                  (0, i.jsxs)(`p`, {
                      className: `num text-xs text-muted-foreground`,
                      children: [`Last updated: `, a.updated_at],
                  })),
              (t[13] = a.updated_at),
              (t[14] = p)),
            t[15] !== f || t[16] !== p
                ? ((u = (0, i.jsxs)(`header`, {
                      className: `hm-enter space-y-2 border-b border-foreground pb-6`,
                      style: r,
                      children: [f, p],
                  })),
                  (t[15] = f),
                  (t[16] = p),
                  (t[17] = u))
                : (u = t[17]),
            (s = `space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base`),
            (c = e.map(o)),
            (t[0] = a.content),
            (t[1] = a.title),
            (t[2] = a.updated_at),
            (t[3] = s),
            (t[4] = c),
            (t[5] = l),
            (t[6] = u),
            (t[7] = d));
    } else ((s = t[3]), (c = t[4]), (l = t[5]), (u = t[6]), (d = t[7]));
    let f;
    t[18] !== s || t[19] !== c
        ? ((f = (0, i.jsx)(`div`, { className: s, children: c })),
          (t[18] = s),
          (t[19] = c),
          (t[20] = f))
        : (f = t[20]);
    let p;
    t[21] !== l || t[22] !== u || t[23] !== f
        ? ((p = (0, i.jsxs)(`article`, { className: l, children: [u, f] })),
          (t[21] = l),
          (t[22] = u),
          (t[23] = f),
          (t[24] = p))
        : (p = t[24]);
    let m;
    return (
        t[25] !== d || t[26] !== p
            ? ((m = (0, i.jsxs)(i.Fragment, { children: [d, p] })),
              (t[25] = d),
              (t[26] = p),
              (t[27] = m))
            : (m = t[27]),
        m
    );
}
function o(e, t) {
    return e.startsWith(`## `)
        ? (0, i.jsx)(
              `h2`,
              {
                  className: `pt-4 text-xl font-bold text-foreground`,
                  children: e.replace(/^##\s+/, ``),
              },
              t,
          )
        : (0, i.jsx)(`p`, { className: `whitespace-pre-line`, children: e }, t);
}
export { a as default };
