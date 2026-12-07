import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n } from './dist-BbC2gxNI.js';
import { t as r } from './pencil-CcfdWsuJ.js';
import { t as i } from './trash-2-Dbo1Vy7k.js';
import { Zt as a, en as o, fn as s, u as c } from './app-vZQhOQgb.js';
import { t as l } from './app-button-DAWzg1RC.js';
import { a as u, i as d, n as f, r as p, t as m } from './card-yu7HIpAT.js';
var h = e(),
    g = t();
function _(e) {
    let t = (0, h.c)(8),
        { documentTypes: _, editingTypeId: v, onEdit: y, onCancelEdit: b } = e,
        x;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, g.jsxs)(d, {
              className: `border-b border-border pb-4`,
              children: [
                  (0, g.jsx)(u, { children: `Document Types Catalogue` }),
                  (0, g.jsx)(p, {
                      children: `Manage active KYC requirements without code changes.`,
                  }),
              ],
          })),
          (t[0] = x))
        : (x = t[0]);
    let S;
    t[1] !== _ || t[2] !== v || t[3] !== b || t[4] !== y
        ? ((S =
              _.length === 0
                  ? (0, g.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No document types configured yet.`,
                    })
                  : _.map((e) => {
                        let t = v === e.id;
                        return (0, g.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-4 py-3.5 text-sm first:pt-2 last:pb-0 ${t ? `rounded-[10px] bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, g.jsxs)(`div`, {
                                        className: `min-w-0 space-y-1`,
                                        children: [
                                            (0, g.jsxs)(`div`, {
                                                className: `flex flex-wrap items-center gap-2`,
                                                children: [
                                                    (0, g.jsx)(`span`, {
                                                        className: `font-medium text-foreground`,
                                                        children: e.name,
                                                    }),
                                                    (0, g.jsx)(c, {
                                                        variant: `outline`,
                                                        className: `font-mono`,
                                                        children: e.slug,
                                                    }),
                                                    e.is_required &&
                                                        (0, g.jsx)(c, {
                                                            variant: `secondary`,
                                                            children: `Required`,
                                                        }),
                                                    e.requires_expiry &&
                                                        (0, g.jsx)(c, {
                                                            variant: `outline`,
                                                            children: `Expiry`,
                                                        }),
                                                ],
                                            }),
                                            e.description &&
                                                (0, g.jsx)(`p`, {
                                                    className: `text-xs text-muted-foreground`,
                                                    children: e.description,
                                                }),
                                        ],
                                    }),
                                    (0, g.jsxs)(`div`, {
                                        className: `flex shrink-0 items-center gap-1.5`,
                                        children: [
                                            (0, g.jsx)(l, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: e.is_active
                                                    ? `secondary`
                                                    : `outline`,
                                                onClick: () =>
                                                    n.patch(
                                                        o.url(e.id),
                                                        {},
                                                        { preserveScroll: !0 },
                                                    ),
                                                className: `h-8`,
                                                children: e.is_active
                                                    ? `Active`
                                                    : `Inactive`,
                                            }),
                                            (0, g.jsx)(l, {
                                                type: `button`,
                                                variant: t
                                                    ? `default`
                                                    : `ghost`,
                                                size: `icon`,
                                                onClick: () => y(e),
                                                'aria-label': `Edit Document Type`,
                                                children: (0, g.jsx)(r, {
                                                    className: `size-4`,
                                                }),
                                            }),
                                            (0, g.jsx)(s, {
                                                title: `Delete document type?`,
                                                description: `Are you sure you want to delete "${e.name}"? This action cannot be undone.`,
                                                onConfirm: () => {
                                                    (t && b(),
                                                        n.delete(a.url(e.id), {
                                                            preserveScroll: !0,
                                                        }));
                                                },
                                                trigger: (0, g.jsx)(l, {
                                                    type: `button`,
                                                    variant: `ghost`,
                                                    size: `icon`,
                                                    'aria-label': `Delete Document Type`,
                                                    className: `text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20`,
                                                    children: (0, g.jsx)(i, {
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
          (t[1] = _),
          (t[2] = v),
          (t[3] = b),
          (t[4] = y),
          (t[5] = S))
        : (S = t[5]);
    let C;
    return (
        t[6] === S
            ? (C = t[7])
            : ((C = (0, g.jsxs)(m, {
                  className: `lg:col-span-8`,
                  children: [
                      x,
                      (0, g.jsx)(f, {
                          className: `divide-y divide-border`,
                          children: S,
                      }),
                  ],
              })),
              (t[6] = S),
              (t[7] = C)),
        C
    );
}
export { _ as DocumentTypeListPartial };
