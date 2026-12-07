import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, t as ee } from './dist-BbC2gxNI.js';
import { t as a } from './pencil-CcfdWsuJ.js';
import { t as o } from './plus-Dy-yH_lE.js';
import { t as s } from './save-DbdcPGa9.js';
import { t as te } from './trash-2-Dbo1Vy7k.js';
import { _ as ne, fn as re, g as ie, h as ae, u as c } from './app-vZQhOQgb.js';
import { t as l } from './app-button-DAWzg1RC.js';
import { t as u } from './app-input-ZmafDdP4.js';
import { t as oe } from './input-error-CZqAxwrS.js';
import { a as d, i as f, n as p, r as m, t as h } from './card-yu7HIpAT.js';
import { t as se } from './checkbox-C203fnkL.js';
import { t as g } from './label-DpFyToQa.js';
var ce = t(),
    _ = e(n(), 1),
    v = r();
function y(e) {
    let t = (0, ce.c)(56),
        { faqs: n } = e,
        [r, y] = (0, _.useState)(`all`),
        [b, x] = (0, _.useState)(null),
        [S, C] = (0, _.useState)(!0),
        w;
    t[0] !== b || t[1] !== n
        ? ((w = n.find((e) => e.id === b) ?? null),
          (t[0] = b),
          (t[1] = n),
          (t[2] = w))
        : (w = t[2]);
    let T = w,
        E;
    if (t[3] !== n) {
        let e = new Set();
        for (let t of n) t.category && e.add(t.category);
        ((E = Array.from(e).sort(le)), (t[3] = n), (t[4] = E));
    } else E = t[4];
    let D = E,
        O;
    bb0: {
        if (r === `all`) {
            O = n;
            break bb0;
        }
        let e;
        if (t[5] !== r || t[6] !== n) {
            let i;
            (t[8] === r
                ? (i = t[9])
                : ((i = (e) => e.category === r), (t[8] = r), (t[9] = i)),
                (e = n.filter(i)),
                (t[5] = r),
                (t[6] = n),
                (t[7] = e));
        } else e = t[7];
        O = e;
    }
    let k = O,
        A;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = function (e) {
              (x(e.id), C(e.is_published));
          }),
          (t[10] = A))
        : (A = t[10]);
    let ue = A,
        j;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = function () {
              (x(null), C(!0));
          }),
          (t[11] = j))
        : (j = t[11]);
    let M = j,
        N = T ? `Edit FAQ` : `Add FAQ`,
        P;
    t[12] === N
        ? (P = t[13])
        : ((P = (0, v.jsx)(d, { children: N })), (t[12] = N), (t[13] = P));
    let F = T
            ? `Update the question, answer, category, or publication status.`
            : `Published FAQs appear on the public FAQ page.`,
        I;
    t[14] === F
        ? (I = t[15])
        : ((I = (0, v.jsx)(m, { children: F })), (t[14] = F), (t[15] = I));
    let L;
    t[16] !== P || t[17] !== I
        ? ((L = (0, v.jsxs)(f, { children: [P, I] })),
          (t[16] = P),
          (t[17] = I),
          (t[18] = L))
        : (L = t[18]);
    let R = T?.id ?? `create`,
        z;
    t[19] === T
        ? (z = t[20])
        : ((z = T ? ne.form(T.id) : ie.form()), (t[19] = T), (t[20] = z));
    let B;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = { preserveScroll: !0 }), (t[21] = B))
        : (B = t[21]);
    let V = !T,
        H;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = () => M()), (t[22] = H))
        : (H = t[22]);
    let U;
    t[23] !== T || t[24] !== n.length || t[25] !== S
        ? ((U = (e) => {
              let { processing: t, errors: r } = e;
              return (0, v.jsxs)(v.Fragment, {
                  children: [
                      (0, v.jsx)(`input`, {
                          type: `hidden`,
                          name: `is_published`,
                          value: S ? `1` : `0`,
                      }),
                      (0, v.jsx)(u, {
                          id: `category`,
                          name: `category`,
                          label: `Category`,
                          placeholder: `Booking`,
                          defaultValue: T?.category ?? ``,
                          error: r.category,
                      }),
                      (0, v.jsx)(u, {
                          id: `question`,
                          name: `question`,
                          label: `Question`,
                          defaultValue: T?.question ?? ``,
                          error: r.question,
                          required: !0,
                      }),
                      (0, v.jsxs)(`div`, {
                          className: `grid gap-2`,
                          children: [
                              (0, v.jsx)(g, {
                                  htmlFor: `answer`,
                                  children: `Answer`,
                              }),
                              (0, v.jsx)(`textarea`, {
                                  id: `answer`,
                                  name: `answer`,
                                  rows: 4,
                                  defaultValue: T?.answer ?? ``,
                                  required: !0,
                                  className: `flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,border-color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20`,
                              }),
                              (0, v.jsx)(oe, { message: r.answer }),
                          ],
                      }),
                      (0, v.jsx)(u, {
                          id: `sort_order`,
                          name: `sort_order`,
                          type: `number`,
                          label: `Sort Order`,
                          defaultValue: T?.sort_order ?? n.length + 1,
                          error: r.sort_order,
                      }),
                      (0, v.jsxs)(`div`, {
                          className: `flex items-center gap-2`,
                          children: [
                              (0, v.jsx)(se, {
                                  id: `faq-is-published`,
                                  checked: S,
                                  onCheckedChange: (e) => C(e === !0),
                              }),
                              (0, v.jsx)(g, {
                                  htmlFor: `faq-is-published`,
                                  children: `Published`,
                              }),
                          ],
                      }),
                      (0, v.jsxs)(`div`, {
                          className: `flex flex-col gap-2`,
                          children: [
                              (0, v.jsx)(l, {
                                  type: `submit`,
                                  loading: t,
                                  icon: T
                                      ? (0, v.jsx)(s, {})
                                      : (0, v.jsx)(o, {}),
                                  className: `w-full`,
                                  children: T ? `Save FAQ Changes` : `Add FAQ`,
                              }),
                              T &&
                                  (0, v.jsx)(l, {
                                      type: `button`,
                                      variant: `destructive`,
                                      onClick: M,
                                      className: `w-full`,
                                      children: `Cancel Editing`,
                                  }),
                          ],
                      }),
                  ],
              });
          }),
          (t[23] = T),
          (t[24] = n.length),
          (t[25] = S),
          (t[26] = U))
        : (U = t[26]);
    let W;
    t[27] !== R || t[28] !== z || t[29] !== V || t[30] !== U
        ? ((W = (0, v.jsx)(p, {
              children: (0, v.jsx)(
                  ee,
                  {
                      ...z,
                      options: B,
                      resetOnSuccess: V,
                      onSuccess: H,
                      className: `space-y-4`,
                      children: U,
                  },
                  R,
              ),
          })),
          (t[27] = R),
          (t[28] = z),
          (t[29] = V),
          (t[30] = U),
          (t[31] = W))
        : (W = t[31]);
    let G;
    t[32] !== L || t[33] !== W
        ? ((G = (0, v.jsxs)(h, {
              className: `lg:col-span-4`,
              children: [L, W],
          })),
          (t[32] = L),
          (t[33] = W),
          (t[34] = G))
        : (G = t[34]);
    let K;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, v.jsx)(d, { children: `Existing FAQs` })), (t[35] = K))
        : (K = t[35]);
    let q;
    t[36] !== n.length || t[37] !== k.length
        ? ((q = (0, v.jsxs)(`div`, {
              children: [
                  K,
                  (0, v.jsxs)(m, {
                      className: `tabular-nums`,
                      children: [k.length, ` of `, n.length, ` items shown`],
                  }),
              ],
          })),
          (t[36] = n.length),
          (t[37] = k.length),
          (t[38] = q))
        : (q = t[38]);
    let J;
    t[39] !== r || t[40] !== D
        ? ((J =
              D.length > 0 &&
              (0, v.jsxs)(`div`, {
                  className: `flex flex-wrap gap-1.5`,
                  children: [
                      (0, v.jsx)(l, {
                          type: `button`,
                          size: `sm`,
                          variant: r === `all` ? `default` : `outline`,
                          onClick: () => y(`all`),
                          className: `h-8`,
                          children: `All`,
                      }),
                      D.map((e) =>
                          (0, v.jsx)(
                              l,
                              {
                                  type: `button`,
                                  size: `sm`,
                                  variant: r === e ? `default` : `outline`,
                                  onClick: () => y(e),
                                  className: `h-8`,
                                  children: e,
                              },
                              e,
                          ),
                      ),
                  ],
              })),
          (t[39] = r),
          (t[40] = D),
          (t[41] = J))
        : (J = t[41]);
    let Y;
    t[42] !== q || t[43] !== J
        ? ((Y = (0, v.jsxs)(f, {
              className: `flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between`,
              children: [q, J],
          })),
          (t[42] = q),
          (t[43] = J),
          (t[44] = Y))
        : (Y = t[44]);
    let X;
    t[45] !== T?.id || t[46] !== k
        ? ((X =
              k.length === 0
                  ? (0, v.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No FAQs found.`,
                    })
                  : k.map((e) => {
                        let t = T?.id === e.id;
                        return (0, v.jsxs)(
                            `div`,
                            {
                                className: `flex items-start justify-between gap-4 py-4 first:pt-2 last:pb-0 ${t ? `rounded-[10px] bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, v.jsxs)(`div`, {
                                        className: `min-w-0 space-y-1.5`,
                                        children: [
                                            (0, v.jsxs)(`div`, {
                                                className: `flex flex-wrap items-center gap-2`,
                                                children: [
                                                    (0, v.jsxs)(`span`, {
                                                        className: `font-mono text-xs text-muted-foreground tabular-nums`,
                                                        children: [
                                                            `#`,
                                                            e.sort_order,
                                                        ],
                                                    }),
                                                    e.category &&
                                                        (0, v.jsx)(c, {
                                                            variant: `outline`,
                                                            children:
                                                                e.category,
                                                        }),
                                                    (0, v.jsx)(c, {
                                                        variant: e.is_published
                                                            ? `secondary`
                                                            : `outline`,
                                                        children: e.is_published
                                                            ? `Published`
                                                            : `Draft`,
                                                    }),
                                                ],
                                            }),
                                            (0, v.jsx)(`p`, {
                                                className: `font-medium text-foreground`,
                                                children: e.question,
                                            }),
                                            (0, v.jsx)(`p`, {
                                                className: `text-sm leading-relaxed text-muted-foreground`,
                                                children: e.answer,
                                            }),
                                        ],
                                    }),
                                    (0, v.jsxs)(`div`, {
                                        className: `flex shrink-0 items-center gap-1`,
                                        children: [
                                            (0, v.jsx)(l, {
                                                type: `button`,
                                                variant: t
                                                    ? `default`
                                                    : `ghost`,
                                                size: `icon`,
                                                onClick: () => ue(e),
                                                'aria-label': `Edit FAQ`,
                                                children: (0, v.jsx)(a, {
                                                    className: `size-4`,
                                                }),
                                            }),
                                            (0, v.jsx)(re, {
                                                title: `Delete FAQ?`,
                                                description: `Are you sure you want to delete "${e.question}"? This action cannot be undone.`,
                                                onConfirm: () => {
                                                    (t && M(),
                                                        i.delete(ae.url(e.id), {
                                                            preserveScroll: !0,
                                                        }));
                                                },
                                                trigger: (0, v.jsx)(l, {
                                                    type: `button`,
                                                    variant: `ghost`,
                                                    size: `icon`,
                                                    'aria-label': `Delete FAQ`,
                                                    className: `text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20`,
                                                    children: (0, v.jsx)(te, {
                                                        className: `size-4`,
                                                    }),
                                                }),
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        );
                    })),
          (t[45] = T?.id),
          (t[46] = k),
          (t[47] = X))
        : (X = t[47]);
    let Z;
    t[48] === X
        ? (Z = t[49])
        : ((Z = (0, v.jsx)(p, {
              className: `divide-y divide-border`,
              children: X,
          })),
          (t[48] = X),
          (t[49] = Z));
    let Q;
    t[50] !== Y || t[51] !== Z
        ? ((Q = (0, v.jsxs)(h, {
              className: `lg:col-span-8`,
              children: [Y, Z],
          })),
          (t[50] = Y),
          (t[51] = Z),
          (t[52] = Q))
        : (Q = t[52]);
    let $;
    return (
        t[53] !== G || t[54] !== Q
            ? (($ = (0, v.jsxs)(`div`, {
                  className: `grid items-start gap-6 lg:grid-cols-12`,
                  children: [G, Q],
              })),
              (t[53] = G),
              (t[54] = Q),
              (t[55] = $))
            : ($ = t[55]),
        $
    );
}
function le(e, t) {
    return e.localeCompare(t);
}
export { y as FaqManagerPartial };
