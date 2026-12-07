import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n } from './dist-BbC2gxNI.js';
import { t as r } from './pencil-CcfdWsuJ.js';
import { t as i } from './power-CtZIbadb.js';
import { t as a } from './trash-2-Dbo1Vy7k.js';
import { t as o } from './status-badge-Cl7L3ahM.js';
import { t as s } from './app-button-DAWzg1RC.js';
import { gt as c, u as l, vt as u } from './app-vZQhOQgb.js';
import { a as d, i as f, n as p, t as m } from './card-yu7HIpAT.js';
var h = e(),
    g = t();
function _(e) {
    let t = (0, h.c)(8),
        { coupons: _, canManage: v, onEdit: y } = e,
        b = v ? `lg:col-span-7` : ``,
        x;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, g.jsx)(f, {
              children: (0, g.jsx)(d, { children: `Existing Coupons` }),
          })),
          (t[0] = x))
        : (x = t[0]);
    let S;
    t[1] !== v || t[2] !== _ || t[3] !== y
        ? ((S = (0, g.jsx)(p, {
              children:
                  _.length === 0
                      ? (0, g.jsx)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: `No coupons created yet.`,
                        })
                      : (0, g.jsx)(`div`, {
                            className: `space-y-3`,
                            children: _.map((e) =>
                                (0, g.jsxs)(
                                    `div`,
                                    {
                                        className: `flex flex-wrap items-start justify-between gap-4 rounded-lg border p-4`,
                                        children: [
                                            (0, g.jsxs)(`div`, {
                                                className: `space-y-1.5`,
                                                children: [
                                                    (0, g.jsxs)(`div`, {
                                                        className: `flex flex-wrap items-center gap-2`,
                                                        children: [
                                                            (0, g.jsx)(`span`, {
                                                                className: `font-mono text-sm font-semibold`,
                                                                children:
                                                                    e.code,
                                                            }),
                                                            (0, g.jsx)(`span`, {
                                                                className: `text-sm font-medium`,
                                                                children:
                                                                    e.name,
                                                            }),
                                                            (0, g.jsx)(o, {
                                                                status: e.is_active
                                                                    ? `active`
                                                                    : `inactive`,
                                                            }),
                                                            e.first_booking_only &&
                                                                (0, g.jsx)(l, {
                                                                    variant: `outline`,
                                                                    children: `First Booking`,
                                                                }),
                                                        ],
                                                    }),
                                                    (0, g.jsxs)(`p`, {
                                                        className: `text-sm text-muted-foreground`,
                                                        children: [
                                                            e.discount_type ===
                                                            `percentage`
                                                                ? `${e.discount_value}% off`
                                                                : `${e.discount_value} fixed off`,
                                                            e.max_discount_amount !==
                                                                null &&
                                                                ` (max ${e.max_discount_amount})`,
                                                            e.min_booking_amount !==
                                                                null &&
                                                                ` · min order ${e.min_booking_amount}`,
                                                            ` · used ${e.used_count}`,
                                                            e.usage_limit_total !==
                                                                null &&
                                                                `/${e.usage_limit_total}`,
                                                        ],
                                                    }),
                                                    (0, g.jsxs)(`div`, {
                                                        className: `flex flex-wrap gap-1.5 text-xs text-muted-foreground`,
                                                        children: [
                                                            (0, g.jsxs)(
                                                                `span`,
                                                                {
                                                                    children: [
                                                                        `Categories:`,
                                                                        ` `,
                                                                        e
                                                                            .category_names
                                                                            .length >
                                                                        0
                                                                            ? e.category_names.join(
                                                                                  `, `,
                                                                              )
                                                                            : `All`,
                                                                    ],
                                                                },
                                                            ),
                                                            (0, g.jsx)(`span`, {
                                                                children: `·`,
                                                            }),
                                                            (0, g.jsxs)(
                                                                `span`,
                                                                {
                                                                    children: [
                                                                        `Services:`,
                                                                        ` `,
                                                                        e
                                                                            .service_names
                                                                            .length >
                                                                        0
                                                                            ? e.service_names.join(
                                                                                  `, `,
                                                                              )
                                                                            : `All`,
                                                                    ],
                                                                },
                                                            ),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            v &&
                                                (0, g.jsxs)(`div`, {
                                                    className: `flex items-center gap-2`,
                                                    children: [
                                                        (0, g.jsx)(s, {
                                                            type: `button`,
                                                            size: `sm`,
                                                            variant: `outline`,
                                                            icon: (0, g.jsx)(
                                                                r,
                                                                {
                                                                    className: `h-3.5 w-3.5`,
                                                                },
                                                            ),
                                                            onClick: () => y(e),
                                                            children: `Edit`,
                                                        }),
                                                        (0, g.jsx)(s, {
                                                            type: `button`,
                                                            size: `sm`,
                                                            variant: `outline`,
                                                            icon: (0, g.jsx)(
                                                                i,
                                                                {
                                                                    className: `h-3.5 w-3.5`,
                                                                },
                                                            ),
                                                            onClick: () =>
                                                                n.patch(
                                                                    u(e.id).url,
                                                                    {},
                                                                    {
                                                                        preserveScroll:
                                                                            !0,
                                                                    },
                                                                ),
                                                            children:
                                                                e.is_active
                                                                    ? `Disable`
                                                                    : `Enable`,
                                                        }),
                                                        (0, g.jsx)(s, {
                                                            type: `button`,
                                                            size: `icon`,
                                                            variant: `destructive`,
                                                            'aria-label': `Delete ${e.code}`,
                                                            icon: (0, g.jsx)(
                                                                a,
                                                                {
                                                                    className: `h-3.5 w-3.5`,
                                                                },
                                                            ),
                                                            onClick: () =>
                                                                n.delete(
                                                                    c(e.id).url,
                                                                    {
                                                                        preserveScroll:
                                                                            !0,
                                                                    },
                                                                ),
                                                        }),
                                                    ],
                                                }),
                                        ],
                                    },
                                    e.id,
                                ),
                            ),
                        }),
          })),
          (t[1] = v),
          (t[2] = _),
          (t[3] = y),
          (t[4] = S))
        : (S = t[4]);
    let C;
    return (
        t[5] !== b || t[6] !== S
            ? ((C = (0, g.jsxs)(m, { className: b, children: [x, S] })),
              (t[5] = b),
              (t[6] = S),
              (t[7] = C))
            : (C = t[7]),
        C
    );
}
export { _ as CouponListPartial };
