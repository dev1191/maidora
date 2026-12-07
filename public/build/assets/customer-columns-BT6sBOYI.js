import { r as e } from './dist-BbC2gxNI.js';
import { t } from './eye-Bp9NLmNM.js';
import { t as n } from './createLucideIcon-i3ETMZdy.js';
import { t as r } from './pencil-CcfdWsuJ.js';
import { t as i } from './trash-2-Dbo1Vy7k.js';
import { t as a } from './status-badge-Cl7L3ahM.js';
import { n as o } from './app-datatable-CymFPG7E.js';
import { t as s } from './button-CA1PmE-k.js';
import {
    Cn as c,
    Jt as l,
    Sn as u,
    _n as d,
    bn as f,
    xn as p,
    yn as m,
} from './app-vZQhOQgb.js';
import { t as h } from './jsx-runtime-JNKNqq_b.js';
var g = n(`Ellipsis`, [
        [`circle`, { cx: `12`, cy: `12`, r: `1`, key: `41hilf` }],
        [`circle`, { cx: `19`, cy: `12`, r: `1`, key: `1wjl8i` }],
        [`circle`, { cx: `5`, cy: `12`, r: `1`, key: `1pcz8c` }],
    ]),
    _ = h();
function v({ onEdit: n, onDelete: h }) {
    return [
        {
            accessorKey: `display_name`,
            header: ({ column: e }) =>
                (0, _.jsx)(o, { column: e, title: `Customer` }),
            cell: ({ row: e }) =>
                (0, _.jsxs)(`div`, {
                    children: [
                        (0, _.jsx)(`p`, {
                            className: `font-medium`,
                            children: e.original.display_name,
                        }),
                        (0, _.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: e.original.email ?? `No email`,
                        }),
                    ],
                }),
        },
        {
            accessorKey: `phone`,
            header: `Phone`,
            cell: ({ row: e }) =>
                (0, _.jsx)(`span`, {
                    className: `tabular-nums`,
                    children: e.original.phone ?? `No phone`,
                }),
        },
        {
            accessorKey: `addresses_count`,
            header: ({ column: e }) =>
                (0, _.jsx)(o, { column: e, title: `Addresses` }),
            cell: ({ row: e }) =>
                (0, _.jsxs)(`span`, {
                    className: `tabular-nums`,
                    children: [e.original.addresses_count, ` saved`],
                }),
        },
        {
            accessorKey: `status`,
            header: ({ column: e }) =>
                (0, _.jsx)(o, { column: e, title: `Status` }),
            cell: ({ row: e }) => (0, _.jsx)(a, { status: e.original.status }),
        },
        {
            accessorKey: `created_at`,
            header: ({ column: e }) =>
                (0, _.jsx)(o, { column: e, title: `Joined` }),
            cell: ({ row: e }) =>
                (0, _.jsx)(`span`, {
                    className: `text-xs text-muted-foreground tabular-nums`,
                    children: e.original.created_at_formatted ?? `—`,
                }),
        },
        {
            id: `actions`,
            enableSorting: !1,
            enableHiding: !1,
            header: () =>
                (0, _.jsx)(`div`, {
                    className: `text-right`,
                    children: `Actions`,
                }),
            cell: ({ row: a }) => {
                let o = a.original;
                return (0, _.jsx)(`div`, {
                    className: `text-right`,
                    children: (0, _.jsxs)(d, {
                        children: [
                            (0, _.jsx)(c, {
                                asChild: !0,
                                children: (0, _.jsxs)(s, {
                                    variant: `ghost`,
                                    size: `icon`,
                                    className: `size-8`,
                                    children: [
                                        (0, _.jsx)(`span`, {
                                            className: `sr-only`,
                                            children: `Open menu`,
                                        }),
                                        (0, _.jsx)(g, { className: `size-4` }),
                                    ],
                                }),
                            }),
                            (0, _.jsxs)(m, {
                                align: `end`,
                                children: [
                                    (0, _.jsx)(p, { children: `Actions` }),
                                    (0, _.jsx)(f, {
                                        asChild: !0,
                                        children: (0, _.jsxs)(e, {
                                            href: l(o.id),
                                            children: [
                                                (0, _.jsx)(t, {
                                                    className: `mr-2 size-4`,
                                                }),
                                                `View`,
                                            ],
                                        }),
                                    }),
                                    (0, _.jsxs)(f, {
                                        onClick: () => n(o),
                                        children: [
                                            (0, _.jsx)(r, {
                                                className: `mr-2 size-4`,
                                            }),
                                            `Edit`,
                                        ],
                                    }),
                                    (0, _.jsx)(u, {}),
                                    (0, _.jsxs)(f, {
                                        variant: `destructive`,
                                        onClick: () => h(o),
                                        children: [
                                            (0, _.jsx)(i, {
                                                className: `mr-2 size-4`,
                                            }),
                                            `Delete`,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            },
        },
    ];
}
export { v as getCustomerColumns };
