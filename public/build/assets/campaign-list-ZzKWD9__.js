import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n } from './dist-BbC2gxNI.js';
import { t as r } from './image-Bg9yNbia.js';
import { t as i } from './pencil-CcfdWsuJ.js';
import { t as a } from './createLucideIcon-i3ETMZdy.js';
import { t as o } from './send-C6Er7wpR.js';
import { t as s } from './trash-2-Dbo1Vy7k.js';
import { t as c } from './status-badge-Cl7L3ahM.js';
import { t as l } from './app-button-DAWzg1RC.js';
import { dt as u, ft as d, pt as f, u as p } from './app-vZQhOQgb.js';
import { a as m, i as h, n as g, t as _ } from './card-yu7HIpAT.js';
var v = a(`Pause`, [
        [
            `rect`,
            {
                x: `14`,
                y: `4`,
                width: `4`,
                height: `16`,
                rx: `1`,
                key: `zuxfzm`,
            },
        ],
        [
            `rect`,
            {
                x: `6`,
                y: `4`,
                width: `4`,
                height: `16`,
                rx: `1`,
                key: `1okwgv`,
            },
        ],
    ]),
    y = a(`Play`, [
        [`polygon`, { points: `6 3 20 12 6 21 6 3`, key: `1oa8hb` }],
    ]),
    b = e(),
    x = t();
function S(e) {
    let t = (0, b.c)(8),
        { campaigns: a, canManage: S, onEdit: C } = e,
        w = S ? `lg:col-span-7` : ``,
        T;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, x.jsx)(h, {
              children: (0, x.jsx)(m, { children: `Campaigns` }),
          })),
          (t[0] = T))
        : (T = t[0]);
    let E;
    t[1] !== a || t[2] !== S || t[3] !== C
        ? ((E = (0, x.jsx)(g, {
              children:
                  a.length === 0
                      ? (0, x.jsx)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: `No campaigns created yet.`,
                        })
                      : (0, x.jsx)(`div`, {
                            className: `space-y-3`,
                            children: a.map((e) =>
                                (0, x.jsxs)(
                                    `div`,
                                    {
                                        className: `flex flex-wrap items-start justify-between gap-4 rounded-lg border p-4`,
                                        children: [
                                            (0, x.jsxs)(`div`, {
                                                className: `flex min-w-0 flex-1 items-start gap-4`,
                                                children: [
                                                    (0, x.jsx)(`div`, {
                                                        className: `flex h-20 w-40 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted/40`,
                                                        children: e.thumb_url
                                                            ? (0, x.jsx)(
                                                                  `img`,
                                                                  {
                                                                      src: e.thumb_url,
                                                                      alt: e.name,
                                                                      width: 160,
                                                                      height: 80,
                                                                      className: `h-full w-full object-cover`,
                                                                  },
                                                              )
                                                            : (0, x.jsx)(r, {
                                                                  className: `h-6 w-6 text-muted-foreground`,
                                                              }),
                                                    }),
                                                    (0, x.jsxs)(`div`, {
                                                        className: `min-w-0 space-y-1.5`,
                                                        children: [
                                                            (0, x.jsxs)(`div`, {
                                                                className: `flex flex-wrap items-center gap-2`,
                                                                children: [
                                                                    (0, x.jsx)(
                                                                        `span`,
                                                                        {
                                                                            className: `font-mono text-sm font-semibold`,
                                                                            children:
                                                                                e.code,
                                                                        },
                                                                    ),
                                                                    (0, x.jsx)(
                                                                        `span`,
                                                                        {
                                                                            className: `text-sm font-medium`,
                                                                            children:
                                                                                e.name,
                                                                        },
                                                                    ),
                                                                    (0, x.jsx)(
                                                                        c,
                                                                        {
                                                                            status: e.status,
                                                                        },
                                                                    ),
                                                                    (0, x.jsx)(
                                                                        p,
                                                                        {
                                                                            variant: `outline`,
                                                                            children:
                                                                                e.channel.toUpperCase(),
                                                                        },
                                                                    ),
                                                                    e.coupon_code &&
                                                                        (0,
                                                                        x.jsxs)(
                                                                            p,
                                                                            {
                                                                                variant: `secondary`,
                                                                                children:
                                                                                    [
                                                                                        `Coupon:`,
                                                                                        ` `,
                                                                                        e.coupon_code,
                                                                                    ],
                                                                            },
                                                                        ),
                                                                ],
                                                            }),
                                                            (0, x.jsx)(`p`, {
                                                                className: `text-sm text-muted-foreground`,
                                                                children:
                                                                    e.message,
                                                            }),
                                                            (0, x.jsxs)(`div`, {
                                                                className: `flex flex-wrap gap-2 text-xs text-muted-foreground`,
                                                                children: [
                                                                    (0, x.jsxs)(
                                                                        `span`,
                                                                        {
                                                                            children:
                                                                                [
                                                                                    `Audience:`,
                                                                                    ` `,
                                                                                    e.audience_type.replaceAll(
                                                                                        `_`,
                                                                                        ` `,
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, x.jsx)(
                                                                        `span`,
                                                                        {
                                                                            children: `·`,
                                                                        },
                                                                    ),
                                                                    (0, x.jsxs)(
                                                                        `span`,
                                                                        {
                                                                            children:
                                                                                [
                                                                                    `Zones:`,
                                                                                    ` `,
                                                                                    e
                                                                                        .zone_names
                                                                                        .length >
                                                                                    0
                                                                                        ? e.zone_names.join(
                                                                                              `, `,
                                                                                          )
                                                                                        : `All`,
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, x.jsx)(
                                                                        `span`,
                                                                        {
                                                                            children: `·`,
                                                                        },
                                                                    ),
                                                                    (0, x.jsxs)(
                                                                        `span`,
                                                                        {
                                                                            children:
                                                                                [
                                                                                    `Sent: `,
                                                                                    e.sent_count,
                                                                                ],
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            S &&
                                                (0, x.jsxs)(`div`, {
                                                    className: `flex items-center gap-2`,
                                                    children: [
                                                        (0, x.jsx)(l, {
                                                            type: `button`,
                                                            size: `sm`,
                                                            variant: `outline`,
                                                            icon: (0, x.jsx)(
                                                                i,
                                                                {
                                                                    className: `h-3.5 w-3.5`,
                                                                },
                                                            ),
                                                            onClick: () => C(e),
                                                            children: `Edit`,
                                                        }),
                                                        (0, x.jsx)(l, {
                                                            type: `button`,
                                                            size: `sm`,
                                                            variant: `outline`,
                                                            icon:
                                                                e.status ===
                                                                `active`
                                                                    ? (0,
                                                                      x.jsx)(
                                                                          v,
                                                                          {
                                                                              className: `h-3.5 w-3.5`,
                                                                          },
                                                                      )
                                                                    : (0,
                                                                      x.jsx)(
                                                                          y,
                                                                          {
                                                                              className: `h-3.5 w-3.5`,
                                                                          },
                                                                      ),
                                                            onClick: () =>
                                                                n.patch(
                                                                    f(e.id).url,
                                                                    {
                                                                        status:
                                                                            e.status ===
                                                                            `active`
                                                                                ? `paused`
                                                                                : `active`,
                                                                    },
                                                                    {
                                                                        preserveScroll:
                                                                            !0,
                                                                    },
                                                                ),
                                                            children:
                                                                e.status ===
                                                                `active`
                                                                    ? `Pause`
                                                                    : `Activate`,
                                                        }),
                                                        (0, x.jsx)(l, {
                                                            type: `button`,
                                                            size: `sm`,
                                                            icon: (0, x.jsx)(
                                                                o,
                                                                {
                                                                    className: `h-3.5 w-3.5`,
                                                                },
                                                            ),
                                                            onClick: () =>
                                                                n.post(
                                                                    d(e.id).url,
                                                                    {},
                                                                    {
                                                                        preserveScroll:
                                                                            !0,
                                                                    },
                                                                ),
                                                            children: `Send`,
                                                        }),
                                                        (0, x.jsx)(l, {
                                                            type: `button`,
                                                            size: `icon`,
                                                            variant: `destructive`,
                                                            'aria-label': `Delete ${e.code}`,
                                                            icon: (0, x.jsx)(
                                                                s,
                                                                {
                                                                    className: `h-3.5 w-3.5`,
                                                                },
                                                            ),
                                                            onClick: () =>
                                                                n.delete(
                                                                    u(e.id).url,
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
          (t[1] = a),
          (t[2] = S),
          (t[3] = C),
          (t[4] = E))
        : (E = t[4]);
    let D;
    return (
        t[5] !== w || t[6] !== E
            ? ((D = (0, x.jsxs)(_, { className: w, children: [T, E] })),
              (t[5] = w),
              (t[6] = E),
              (t[7] = D))
            : (D = t[7]),
        D
    );
}
export { S as CampaignListPartial };
