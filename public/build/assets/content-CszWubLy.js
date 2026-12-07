import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i } from './dist-BbC2gxNI.js';
import { t as a } from './app-button-DAWzg1RC.js';
import { d as o, f as s } from './app-vZQhOQgb.js';
import { CmsPagesPartial as c } from './cms-page-BmgxKzda.js';
import { FaqManagerPartial as l } from './faq-Dz9g1Kor.js';
import { SubmissionsPartial as u } from './submission-CmCirE91.js';
var d = t(),
    f = e(n(), 1),
    p = r();
function m() {
    if (typeof window > `u`) return `faqs`;
    let e = new URLSearchParams(window.location.search).get(`tab`);
    return e === `faqs` || e === `pages` || e === `submissions` ? e : `faqs`;
}
function h(e) {
    let t = (0, d.c)(30),
        { pages: n, faqs: r, submissions: o } = e,
        [s, h] = (0, f.useState)(m),
        g;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = function (e) {
              if ((h(e), typeof window < `u`)) {
                  let t = new URL(window.location.href);
                  (t.searchParams.set(`tab`, e),
                      window.history.replaceState({}, ``, t));
              }
          }),
          (t[0] = g))
        : (g = t[0]);
    let _ = g,
        v;
    t[1] === r.length
        ? (v = t[2])
        : ((v = { key: `faqs`, label: `FAQs`, count: r.length }),
          (t[1] = r.length),
          (t[2] = v));
    let y;
    t[3] === n.length
        ? (y = t[4])
        : ((y = { key: `pages`, label: `Legal Pages`, count: n.length }),
          (t[3] = n.length),
          (t[4] = y));
    let b;
    t[5] === o.length
        ? (b = t[6])
        : ((b = { key: `submissions`, label: `Inquiries`, count: o.length }),
          (t[5] = o.length),
          (t[6] = b));
    let x;
    t[7] !== v || t[8] !== y || t[9] !== b
        ? ((x = [v, y, b]), (t[7] = v), (t[8] = y), (t[9] = b), (t[10] = x))
        : (x = t[10]);
    let S = x,
        C;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, p.jsx)(i, { title: `Content & FAQs` })), (t[11] = C))
        : (C = t[11]);
    let w;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, p.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, p.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Public Website Content`,
                  }),
                  (0, p.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Manage FAQs, legal pages, and customer contact inquiries.`,
                  }),
              ],
          })),
          (t[12] = w))
        : (w = t[12]);
    let T;
    t[13] !== s || t[14] !== S
        ? ((T = (0, p.jsxs)(`div`, {
              className: `flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end`,
              children: [
                  w,
                  (0, p.jsx)(`div`, {
                      role: `tablist`,
                      'aria-label': `Content sections`,
                      className: `flex flex-wrap gap-2`,
                      children: S.map((e) =>
                          (0, p.jsxs)(
                              a,
                              {
                                  type: `button`,
                                  role: `tab`,
                                  'aria-selected': s === e.key,
                                  size: `sm`,
                                  variant: s === e.key ? `default` : `outline`,
                                  onClick: () => _(e.key),
                                  className: `h-9 tabular-nums`,
                                  children: [
                                      (0, p.jsx)(`span`, { children: e.label }),
                                      (0, p.jsxs)(`span`, {
                                          className:
                                              s === e.key
                                                  ? `opacity-80`
                                                  : `text-muted-foreground`,
                                          children: [`(`, e.count, `)`],
                                      }),
                                  ],
                              },
                              e.key,
                          ),
                      ),
                  }),
              ],
          })),
          (t[13] = s),
          (t[14] = S),
          (t[15] = T))
        : (T = t[15]);
    let E;
    t[16] !== r || t[17] !== s
        ? ((E = s === `faqs` && (0, p.jsx)(l, { faqs: r })),
          (t[16] = r),
          (t[17] = s),
          (t[18] = E))
        : (E = t[18]);
    let D;
    t[19] !== n || t[20] !== s
        ? ((D = s === `pages` && (0, p.jsx)(c, { pages: n })),
          (t[19] = n),
          (t[20] = s),
          (t[21] = D))
        : (D = t[21]);
    let O;
    t[22] !== o || t[23] !== s
        ? ((O = s === `submissions` && (0, p.jsx)(u, { submissions: o })),
          (t[22] = o),
          (t[23] = s),
          (t[24] = O))
        : (O = t[24]);
    let k;
    return (
        t[25] !== D || t[26] !== O || t[27] !== T || t[28] !== E
            ? ((k = (0, p.jsxs)(p.Fragment, {
                  children: [
                      C,
                      (0, p.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [T, E, D, O],
                      }),
                  ],
              })),
              (t[25] = D),
              (t[26] = O),
              (t[27] = T),
              (t[28] = E),
              (t[29] = k))
            : (k = t[29]),
        k
    );
}
h.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: o() },
        { title: `Content & FAQs`, href: s() },
    ],
};
export { h as default };
