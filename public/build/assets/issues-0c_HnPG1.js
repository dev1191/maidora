import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { l as t, n, o as r } from './dist-BbC2gxNI.js';
import {
    In as i,
    L as a,
    R as o,
    u as s,
    z as c,
    zn as l,
} from './app-vZQhOQgb.js';
import { n as u, r as d, t as f } from './jsx-runtime-JNKNqq_b.js';
import { t as p } from './status-badge-Cl7L3ahM.js';
import { t as m } from './app-button-DAWzg1RC.js';
import { n as h, t as g } from './app-datatable-CymFPG7E.js';
import { t as _ } from './app-drawer-CddNoVCO.js';
import { t as v } from './app-select-DOtIdnTK.js';
import { t as y } from './button-CA1PmE-k.js';
import { a as b, i as x, n as S, t as C } from './card-yu7HIpAT.js';
import { t as w } from './checkbox-C203fnkL.js';
import { t as T } from './label-DpFyToQa.js';
import { t as E } from './utils-eYyV2iIu.js';
var D = e(d(), 1),
    O = u(),
    k = f();
function A(e) {
    let t = (0, O.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = E(
              `flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, k.jsx)(`textarea`, {
                  'data-slot': `textarea`,
                  className: i,
                  ...r,
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function j({
    issues: e,
    statusFilter: u,
    statuses: d,
    recentRefunds: f,
    recentPayouts: E,
}) {
    let [O, j] = (0, D.useState)(null),
        M = r({ body: ``, is_internal_note: !1 }),
        N = r({
            status: `investigating`,
            resolution_notes: ``,
            refund_id: ``,
            payout_id: ``,
            hold_payout: !1,
        });
    function P(e) {
        (j(e),
            M.reset(),
            N.setData({
                status: e.status,
                resolution_notes: e.resolution_notes ?? ``,
                refund_id: e.refund ? String(e.refund.id) : ``,
                payout_id: e.payout ? String(e.payout.id) : ``,
                hold_payout: e.hold_payout,
            }));
    }
    let F = (0, D.useMemo)(
            () => [
                {
                    accessorKey: `issue_number`,
                    header: ({ column: e }) =>
                        (0, k.jsx)(h, { column: e, title: `Issue #` }),
                    cell: ({ row: e }) =>
                        (0, k.jsxs)(`div`, {
                            children: [
                                (0, k.jsx)(`p`, {
                                    className: `font-mono text-xs font-medium`,
                                    children: e.original.issue_number,
                                }),
                                (0, k.jsx)(`p`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: e.original.booking_number ?? `—`,
                                }),
                            ],
                        }),
                },
                {
                    accessorKey: `title`,
                    header: `Incident`,
                    cell: ({ row: e }) =>
                        (0, k.jsxs)(`div`, {
                            children: [
                                (0, k.jsx)(`p`, {
                                    className: `font-medium`,
                                    children: e.original.title,
                                }),
                                (0, k.jsxs)(`p`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: [
                                        e.original.category,
                                        ` ·`,
                                        ` `,
                                        e.original.reporter_name,
                                    ],
                                }),
                            ],
                        }),
                },
                {
                    accessorKey: `severity`,
                    header: ({ column: e }) =>
                        (0, k.jsx)(h, { column: e, title: `Severity` }),
                    cell: ({ row: e }) =>
                        (0, k.jsx)(s, {
                            variant: `outline`,
                            children: e.original.severity,
                        }),
                },
                {
                    accessorKey: `status`,
                    header: ({ column: e }) =>
                        (0, k.jsx)(h, { column: e, title: `Status` }),
                    cell: ({ row: e }) =>
                        (0, k.jsx)(p, { status: e.original.status }),
                },
                {
                    id: `actions`,
                    enableSorting: !1,
                    enableHiding: !1,
                    header: () =>
                        (0, k.jsx)(`div`, {
                            className: `text-right`,
                            children: `Action`,
                        }),
                    cell: ({ row: e }) =>
                        (0, k.jsx)(`div`, {
                            className: `text-right`,
                            children: (0, k.jsxs)(y, {
                                size: `sm`,
                                variant: `outline`,
                                onClick: () => P(e.original),
                                children: [
                                    (0, k.jsx)(l, {
                                        className: `mr-1.5 size-3.5`,
                                    }),
                                    `Manage`,
                                ],
                            }),
                        }),
                },
            ],
            [],
        ),
        I = O ? (e.data.find((e) => e.id === O.id) ?? O) : null;
    return (0, k.jsxs)(k.Fragment, {
        children: [
            (0, k.jsx)(n, { title: `Issues & Support` }),
            (0, k.jsxs)(`div`, {
                className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                children: [
                    (0, k.jsx)(`div`, {
                        className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
                        children: (0, k.jsxs)(`div`, {
                            className: `space-y-1`,
                            children: [
                                (0, k.jsx)(`h1`, {
                                    className: `text-2xl font-semibold tracking-tight`,
                                    children: `Issues & Support Tickets`,
                                }),
                                (0, k.jsx)(`p`, {
                                    className: `text-sm text-muted-foreground`,
                                    children: `Investigate booking incidents, post public replies or internal staff notes, and link refunds or payout holds.`,
                                }),
                            ],
                        }),
                    }),
                    (0, k.jsxs)(C, {
                        children: [
                            (0, k.jsx)(x, {
                                children: (0, k.jsx)(b, {
                                    children: `Incident Queue`,
                                }),
                            }),
                            (0, k.jsx)(S, {
                                children: (0, k.jsx)(g, {
                                    columns: F,
                                    data: e.data,
                                    paginated: e,
                                    showColumnToggle: !0,
                                    emptyMessage: `No booking issues reported.`,
                                    toolbar: (0, k.jsxs)(`select`, {
                                        className: `h-9 rounded-md border border-input bg-background px-3 text-sm`,
                                        value: u,
                                        onChange: (e) =>
                                            t.get(
                                                o.url({
                                                    query: {
                                                        status: e.target.value,
                                                    },
                                                }),
                                            ),
                                        children: [
                                            (0, k.jsx)(`option`, {
                                                value: `all`,
                                                children: `All statuses`,
                                            }),
                                            d.map((e) =>
                                                (0, k.jsx)(
                                                    `option`,
                                                    { value: e, children: e },
                                                    e,
                                                ),
                                            ),
                                        ],
                                    }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, k.jsx)(_, {
                open: I !== null,
                onOpenChange: (e) => {
                    e || j(null);
                },
                title: I?.issue_number ?? `Issue`,
                description: I?.title,
                className: `sm:max-w-xl`,
                children:
                    I &&
                    (0, k.jsxs)(`div`, {
                        className: `space-y-6`,
                        children: [
                            (0, k.jsxs)(`div`, {
                                className: `rounded-lg border border-border bg-muted/30 p-3 text-sm`,
                                children: [
                                    (0, k.jsxs)(`p`, {
                                        className: `font-medium`,
                                        children: [
                                            `Booking: `,
                                            I.booking_number ?? `—`,
                                            ` · Worker:`,
                                            ` `,
                                            I.worker_name ?? `Unassigned`,
                                        ],
                                    }),
                                    (0, k.jsx)(`p`, {
                                        className: `mt-1 text-muted-foreground`,
                                        children: I.description,
                                    }),
                                ],
                            }),
                            I.ticket &&
                                (0, k.jsxs)(`div`, {
                                    className: `space-y-3`,
                                    children: [
                                        (0, k.jsxs)(`h3`, {
                                            className: `text-sm font-semibold`,
                                            children: [
                                                `Ticket `,
                                                I.ticket.ticket_number,
                                            ],
                                        }),
                                        (0, k.jsx)(`div`, {
                                            className: `max-h-60 space-y-2 overflow-y-auto rounded-lg border border-border p-3`,
                                            children: I.ticket.messages.map(
                                                (e) =>
                                                    (0, k.jsxs)(
                                                        `div`,
                                                        {
                                                            className:
                                                                e.is_internal_note
                                                                    ? `rounded-md border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs`
                                                                    : `rounded-md border border-border bg-card p-2.5 text-xs`,
                                                            children: [
                                                                (0, k.jsxs)(
                                                                    `div`,
                                                                    {
                                                                        className: `flex items-center justify-between gap-2 font-medium`,
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                k.jsxs)(
                                                                                    `span`,
                                                                                    {
                                                                                        children:
                                                                                            [
                                                                                                e.sender_name,
                                                                                                ` (`,
                                                                                                e.sender_role,
                                                                                                `)`,
                                                                                            ],
                                                                                    },
                                                                                ),
                                                                                e.is_internal_note &&
                                                                                    (0,
                                                                                    k.jsx)(
                                                                                        s,
                                                                                        {
                                                                                            variant: `outline`,
                                                                                            children: `Internal Note`,
                                                                                        },
                                                                                    ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, k.jsx)(
                                                                    `p`,
                                                                    {
                                                                        className: `mt-1 whitespace-pre-wrap`,
                                                                        children:
                                                                            e.body,
                                                                    },
                                                                ),
                                                            ],
                                                        },
                                                        e.id,
                                                    ),
                                            ),
                                        }),
                                        (0, k.jsxs)(`form`, {
                                            onSubmit: (e) => {
                                                (e.preventDefault(),
                                                    I.ticket &&
                                                        M.post(
                                                            a.url(I.ticket.id),
                                                            {
                                                                preserveScroll:
                                                                    !0,
                                                                onSuccess: () =>
                                                                    M.reset(),
                                                            },
                                                        ));
                                            },
                                            className: `space-y-3`,
                                            children: [
                                                (0, k.jsx)(A, {
                                                    rows: 3,
                                                    placeholder: `Write a reply or internal staff note...`,
                                                    value: M.data.body,
                                                    onChange: (e) =>
                                                        M.setData(
                                                            `body`,
                                                            e.target.value,
                                                        ),
                                                    required: !0,
                                                }),
                                                (0, k.jsxs)(`div`, {
                                                    className: `flex items-center justify-between gap-3`,
                                                    children: [
                                                        (0, k.jsxs)(`label`, {
                                                            className: `flex items-center gap-2 text-xs`,
                                                            children: [
                                                                (0, k.jsx)(w, {
                                                                    checked:
                                                                        M.data
                                                                            .is_internal_note,
                                                                    onCheckedChange:
                                                                        (e) =>
                                                                            M.setData(
                                                                                `is_internal_note`,
                                                                                !!e,
                                                                            ),
                                                                }),
                                                                (0, k.jsx)(
                                                                    `span`,
                                                                    {
                                                                        children: `Internal staff note (hidden from customer/worker)`,
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, k.jsx)(m, {
                                                            type: `submit`,
                                                            size: `sm`,
                                                            disabled:
                                                                M.processing,
                                                            children: `Send`,
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            (0, k.jsxs)(`form`, {
                                onSubmit: (e) => {
                                    (e.preventDefault(),
                                        N.post(c.url(I.id), {
                                            preserveScroll: !0,
                                        }));
                                },
                                className: `space-y-4 border-t border-border pt-4`,
                                children: [
                                    (0, k.jsxs)(`div`, {
                                        className: `flex items-center gap-2 text-sm font-semibold`,
                                        children: [
                                            (0, k.jsx)(i, {
                                                className: `size-4`,
                                            }),
                                            (0, k.jsx)(`span`, {
                                                children: `Resolution & Financial Linkage`,
                                            }),
                                        ],
                                    }),
                                    (0, k.jsx)(v, {
                                        label: `Issue Status`,
                                        value: N.data.status,
                                        onValueChange: (e) =>
                                            N.setData(`status`, e),
                                        options: d.map((e) => ({
                                            label: e,
                                            value: e,
                                        })),
                                    }),
                                    (0, k.jsxs)(`div`, {
                                        className: `grid gap-3 sm:grid-cols-2`,
                                        children: [
                                            (0, k.jsx)(v, {
                                                label: `Linked Refund`,
                                                placeholder: `None`,
                                                value: N.data.refund_id,
                                                onValueChange: (e) =>
                                                    N.setData(`refund_id`, e),
                                                options: f.map((e) => ({
                                                    label: e.refund_reference,
                                                    value: String(e.id),
                                                })),
                                            }),
                                            (0, k.jsx)(v, {
                                                label: `Linked Payout`,
                                                placeholder: `None`,
                                                value: N.data.payout_id,
                                                onValueChange: (e) =>
                                                    N.setData(`payout_id`, e),
                                                options: E.map((e) => ({
                                                    label: e.payout_number,
                                                    value: String(e.id),
                                                })),
                                            }),
                                        ],
                                    }),
                                    (0, k.jsxs)(`label`, {
                                        className: `flex items-center gap-2 text-sm`,
                                        children: [
                                            (0, k.jsx)(w, {
                                                checked: N.data.hold_payout,
                                                onCheckedChange: (e) =>
                                                    N.setData(
                                                        `hold_payout`,
                                                        !!e,
                                                    ),
                                            }),
                                            (0, k.jsx)(`span`, {
                                                children: `Place linked payout on hold`,
                                            }),
                                        ],
                                    }),
                                    (0, k.jsxs)(`div`, {
                                        className: `grid gap-2`,
                                        children: [
                                            (0, k.jsx)(T, {
                                                htmlFor: `resolution_notes`,
                                                children: `Resolution Notes`,
                                            }),
                                            (0, k.jsx)(A, {
                                                id: `resolution_notes`,
                                                rows: 2,
                                                value: N.data.resolution_notes,
                                                onChange: (e) =>
                                                    N.setData(
                                                        `resolution_notes`,
                                                        e.target.value,
                                                    ),
                                            }),
                                        ],
                                    }),
                                    (0, k.jsx)(m, {
                                        type: `submit`,
                                        disabled: N.processing,
                                        children: `Update Issue`,
                                    }),
                                ],
                            }),
                        ],
                    }),
            }),
        ],
    });
}
export { j as default };
