import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { l as t, n, o as r, r as i } from './dist-BbC2gxNI.js';
import { r as a, t as o } from './jsx-runtime-JNKNqq_b.js';
import {
    Bt as s,
    Gt as c,
    Rt as l,
    d as u,
    t as d,
    u as f,
    zt as p,
} from './app-vZQhOQgb.js';
import { t as m } from './status-badge-Cl7L3ahM.js';
import { t as h } from './app-button-DAWzg1RC.js';
import { t as g } from './app-select-DOtIdnTK.js';
import { t as _ } from './data-table-pagination-Bin332nW.js';
import { a as v, i as y, n as b, t as x } from './card-yu7HIpAT.js';
import { t as S } from './label-DpFyToQa.js';
import { AutoDispatchDialog as C } from './auto-dispatch-dialog-WywspfYd.js';
import { DispatchStats as w } from './dispatch-stats-DbBxCWHy.js';
import { ManualAssignCard as T } from './manual-assign-card-udq7gOS8.js';
import { OnlineWorkersCard as E } from './online-workers-card-Cp48Gn8J.js';
var D = e(a(), 1),
    O = o();
function k({
    activeBookings: e,
    onlineWorkers: a,
    zones: o,
    filters: u,
    stats: k,
}) {
    let [A, j] = (0, D.useState)(null),
        [M, N] = (0, D.useState)([]),
        [P, F] = (0, D.useState)(!1),
        I = r({ worker_id: ``, override_reason: `` });
    function L(e) {
        t.get(
            s.url({
                query: {
                    zone_id: e.zone_id ?? u.zone_id,
                    status: e.status ?? u.status,
                },
            }),
            {},
            { preserveState: !0, replace: !0 },
        );
    }
    async function R(e) {
        (j(e),
            I.setData({
                worker_id: e.assigned_worker
                    ? String(e.assigned_worker.id)
                    : ``,
                override_reason: ``,
            }),
            F(!0));
        try {
            let t = await fetch(p.url({ query: { booking_id: e.id } }), {
                headers: { Accept: `application/json` },
            });
            if (t.ok) {
                let e = await t.json();
                N(e.candidates ?? []);
            } else N([]);
        } catch {
            N([]);
        } finally {
            F(!1);
        }
    }
    function z(e) {
        (e.preventDefault(),
            A &&
                I.post(l.url(A.id), {
                    preserveScroll: !0,
                    onSuccess: () => {
                        (j(null), I.reset());
                    },
                }));
    }
    let [B, V] = (0, D.useState)(null),
        [H, U] = (0, D.useState)(!1);
    return (
        d(`admin.dispatch`, `.dispatch.updated`, () => {
            t.reload({ only: [`stats`, `activeBookings`, `onlineWorkers`] });
        }),
        (0, O.jsxs)(O.Fragment, {
            children: [
                (0, O.jsx)(n, { title: `Live Dispatch` }),
                (0, O.jsxs)(`div`, {
                    className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                    children: [
                        (0, O.jsxs)(`div`, {
                            className: `flex flex-wrap items-center justify-between gap-4`,
                            children: [
                                (0, O.jsxs)(`div`, {
                                    children: [
                                        (0, O.jsx)(`h1`, {
                                            className: `text-2xl font-semibold tracking-tight`,
                                            children: `Live Operations Dispatch`,
                                        }),
                                        (0, O.jsx)(`p`, {
                                            className: `text-sm text-muted-foreground`,
                                            children: `Monitor active dispatch rounds, inspect ranked candidates, and manually assign workers.`,
                                        }),
                                    ],
                                }),
                                (0, O.jsxs)(`div`, {
                                    className: `flex flex-wrap items-center gap-2`,
                                    children: [
                                        (0, O.jsx)(`div`, {
                                            className: `w-44`,
                                            children: (0, O.jsx)(g, {
                                                value: u.zone_id,
                                                onValueChange: (e) =>
                                                    L({ zone_id: e }),
                                                options: [
                                                    {
                                                        value: ``,
                                                        label: `All Zones`,
                                                    },
                                                    ...o.map((e) => ({
                                                        value: String(e.id),
                                                        label: e.name,
                                                    })),
                                                ],
                                            }),
                                        }),
                                        (0, O.jsx)(`div`, {
                                            className: `w-48`,
                                            children: (0, O.jsx)(g, {
                                                value: u.status,
                                                onValueChange: (e) =>
                                                    L({ status: e }),
                                                options: [
                                                    {
                                                        value: ``,
                                                        label: `All Active Statuses`,
                                                    },
                                                    {
                                                        value: `pending`,
                                                        label: `Pending`,
                                                    },
                                                    {
                                                        value: `searching`,
                                                        label: `Searching`,
                                                    },
                                                    {
                                                        value: `assigned`,
                                                        label: `Assigned`,
                                                    },
                                                    {
                                                        value: `accepted`,
                                                        label: `Accepted`,
                                                    },
                                                    {
                                                        value: `arriving`,
                                                        label: `Arriving`,
                                                    },
                                                    {
                                                        value: `arrived`,
                                                        label: `Arrived`,
                                                    },
                                                    {
                                                        value: `in_progress`,
                                                        label: `In Progress`,
                                                    },
                                                    {
                                                        value: `failed`,
                                                        label: `Failed`,
                                                    },
                                                ],
                                            }),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, O.jsx)(w, { stats: k }),
                        (0, O.jsxs)(`div`, {
                            className: `grid gap-6 lg:grid-cols-3`,
                            children: [
                                (0, O.jsxs)(x, {
                                    className: `lg:col-span-2`,
                                    children: [
                                        (0, O.jsx)(y, {
                                            children: (0, O.jsxs)(v, {
                                                className: `text-base`,
                                                children: [
                                                    `Active Dispatch Queue (`,
                                                    e.total,
                                                    `)`,
                                                ],
                                            }),
                                        }),
                                        (0, O.jsx)(b, {
                                            className: `space-y-3`,
                                            children:
                                                e.data.length === 0
                                                    ? (0, O.jsx)(`p`, {
                                                          className: `text-sm text-muted-foreground`,
                                                          children: `No active or pending bookings match the selected filters.`,
                                                      })
                                                    : (0, O.jsxs)(O.Fragment, {
                                                          children: [
                                                              e.data.map((e) =>
                                                                  (0, O.jsxs)(
                                                                      `div`,
                                                                      {
                                                                          className: `flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between`,
                                                                          children:
                                                                              [
                                                                                  (0,
                                                                                  O.jsxs)(
                                                                                      `div`,
                                                                                      {
                                                                                          className: `space-y-1`,
                                                                                          children:
                                                                                              [
                                                                                                  (0,
                                                                                                  O.jsxs)(
                                                                                                      `div`,
                                                                                                      {
                                                                                                          className: `flex flex-wrap items-center gap-2`,
                                                                                                          children:
                                                                                                              [
                                                                                                                  (0,
                                                                                                                  O.jsx)(
                                                                                                                      i,
                                                                                                                      {
                                                                                                                          href: c(
                                                                                                                              e.id,
                                                                                                                          ),
                                                                                                                          className: `font-semibold hover:underline`,
                                                                                                                          children:
                                                                                                                              e.booking_number,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  (0,
                                                                                                                  O.jsx)(
                                                                                                                      m,
                                                                                                                      {
                                                                                                                          status: e.status,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  (0,
                                                                                                                  O.jsx)(
                                                                                                                      f,
                                                                                                                      {
                                                                                                                          variant: `outline`,
                                                                                                                          children:
                                                                                                                              e.booking_type,
                                                                                                                      },
                                                                                                                  ),
                                                                                                                  e.zone_name &&
                                                                                                                      (0,
                                                                                                                      O.jsx)(
                                                                                                                          `span`,
                                                                                                                          {
                                                                                                                              className: `text-xs text-muted-foreground`,
                                                                                                                              children:
                                                                                                                                  e.zone_name,
                                                                                                                          },
                                                                                                                      ),
                                                                                                              ],
                                                                                                      },
                                                                                                  ),
                                                                                                  (0,
                                                                                                  O.jsxs)(
                                                                                                      `p`,
                                                                                                      {
                                                                                                          className: `text-sm text-muted-foreground`,
                                                                                                          children:
                                                                                                              [
                                                                                                                  e.customer_name,
                                                                                                                  ` •`,
                                                                                                                  ` `,
                                                                                                                  e.items_summary ||
                                                                                                                      `Service`,
                                                                                                                  ` `,
                                                                                                                  `(`,
                                                                                                                  e.duration_minutes,
                                                                                                                  `m)`,
                                                                                                              ],
                                                                                                      },
                                                                                                  ),
                                                                                                  e.assigned_worker &&
                                                                                                      (0,
                                                                                                      O.jsxs)(
                                                                                                          `p`,
                                                                                                          {
                                                                                                              className: `text-xs text-muted-foreground`,
                                                                                                              children:
                                                                                                                  [
                                                                                                                      `Worker:`,
                                                                                                                      ` `,
                                                                                                                      e
                                                                                                                          .assigned_worker
                                                                                                                          .display_name,
                                                                                                                      ` `,
                                                                                                                      `(`,
                                                                                                                      e
                                                                                                                          .assigned_worker
                                                                                                                          .worker_code,
                                                                                                                      `) —`,
                                                                                                                      ` `,
                                                                                                                      e.assignment_status,
                                                                                                                  ],
                                                                                                          },
                                                                                                      ),
                                                                                              ],
                                                                                      },
                                                                                  ),
                                                                                  (0,
                                                                                  O.jsxs)(
                                                                                      `div`,
                                                                                      {
                                                                                          className: `flex flex-wrap items-center gap-2`,
                                                                                          children:
                                                                                              [
                                                                                                  [
                                                                                                      `pending`,
                                                                                                      `searching`,
                                                                                                  ].includes(
                                                                                                      e.status,
                                                                                                  ) &&
                                                                                                      (0,
                                                                                                      O.jsx)(
                                                                                                          h,
                                                                                                          {
                                                                                                              type: `button`,
                                                                                                              size: `sm`,
                                                                                                              variant: `outline`,
                                                                                                              onClick:
                                                                                                                  async () => {
                                                                                                                      if (
                                                                                                                          (V(
                                                                                                                              e,
                                                                                                                          ),
                                                                                                                          e.booking_type ===
                                                                                                                              `instant`)
                                                                                                                      ) {
                                                                                                                          F(
                                                                                                                              !0,
                                                                                                                          );
                                                                                                                          try {
                                                                                                                              let t =
                                                                                                                                  await fetch(
                                                                                                                                      p.url(
                                                                                                                                          {
                                                                                                                                              query: {
                                                                                                                                                  booking_id:
                                                                                                                                                      e.id,
                                                                                                                                              },
                                                                                                                                          },
                                                                                                                                      ),
                                                                                                                                      {
                                                                                                                                          headers:
                                                                                                                                              {
                                                                                                                                                  Accept: `application/json`,
                                                                                                                                              },
                                                                                                                                      },
                                                                                                                                  );
                                                                                                                              if (
                                                                                                                                  t.ok
                                                                                                                              ) {
                                                                                                                                  let e =
                                                                                                                                      await t.json();
                                                                                                                                  N(
                                                                                                                                      e.candidates ??
                                                                                                                                          [],
                                                                                                                                  );
                                                                                                                              }
                                                                                                                          } finally {
                                                                                                                              F(
                                                                                                                                  !1,
                                                                                                                              );
                                                                                                                          }
                                                                                                                      }
                                                                                                                  },
                                                                                                              children: `Run Auto-Dispatch`,
                                                                                                          },
                                                                                                      ),
                                                                                                  [
                                                                                                      `pending`,
                                                                                                      `searching`,
                                                                                                      `assigned`,
                                                                                                  ].includes(
                                                                                                      e.status,
                                                                                                  ) &&
                                                                                                      (0,
                                                                                                      O.jsx)(
                                                                                                          h,
                                                                                                          {
                                                                                                              type: `button`,
                                                                                                              size: `sm`,
                                                                                                              onClick:
                                                                                                                  () =>
                                                                                                                      R(
                                                                                                                          e,
                                                                                                                      ),
                                                                                                              children: `Assign Worker`,
                                                                                                          },
                                                                                                      ),
                                                                                              ],
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                      e.id,
                                                                  ),
                                                              ),
                                                              (0, O.jsx)(
                                                                  `div`,
                                                                  {
                                                                      className: `pt-2`,
                                                                      children:
                                                                          (0,
                                                                          O.jsx)(
                                                                              _,
                                                                              {
                                                                                  paginated:
                                                                                      e,
                                                                              },
                                                                          ),
                                                                  },
                                                              ),
                                                          ],
                                                      }),
                                        }),
                                    ],
                                }),
                                (0, O.jsxs)(`div`, {
                                    className: `space-y-6`,
                                    children: [
                                        A &&
                                            (0, O.jsxs)(x, {
                                                children: [
                                                    (0, O.jsx)(y, {
                                                        children: (0, O.jsxs)(
                                                            v,
                                                            {
                                                                className: `text-base`,
                                                                children: [
                                                                    `Manual Assign:`,
                                                                    ` `,
                                                                    A.booking_number,
                                                                ],
                                                            },
                                                        ),
                                                    }),
                                                    (0, O.jsx)(b, {
                                                        children: (0, O.jsxs)(
                                                            `form`,
                                                            {
                                                                onSubmit: z,
                                                                className: `space-y-4`,
                                                                children: [
                                                                    (0, O.jsxs)(
                                                                        `div`,
                                                                        {
                                                                            className: `space-y-1.5`,
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    O.jsx)(
                                                                                        S,
                                                                                        {
                                                                                            children: `Ranked Candidates`,
                                                                                        },
                                                                                    ),
                                                                                    P
                                                                                        ? (0,
                                                                                          O.jsx)(
                                                                                              `p`,
                                                                                              {
                                                                                                  className: `text-xs text-muted-foreground`,
                                                                                                  children: `Loading eligible workers...`,
                                                                                              },
                                                                                          )
                                                                                        : M.length >
                                                                                            0
                                                                                          ? (0,
                                                                                            O.jsx)(
                                                                                                `div`,
                                                                                                {
                                                                                                    className: `max-h-40 space-y-1.5 overflow-y-auto rounded-md border p-2`,
                                                                                                    children:
                                                                                                        M.map(
                                                                                                            (
                                                                                                                e,
                                                                                                            ) =>
                                                                                                                (0,
                                                                                                                O.jsxs)(
                                                                                                                    `button`,
                                                                                                                    {
                                                                                                                        type: `button`,
                                                                                                                        onClick:
                                                                                                                            () =>
                                                                                                                                I.setData(
                                                                                                                                    `worker_id`,
                                                                                                                                    String(
                                                                                                                                        e.id,
                                                                                                                                    ),
                                                                                                                                ),
                                                                                                                        className: `flex w-full items-center justify-between rounded px-2 py-1 text-left text-xs hover:bg-muted`,
                                                                                                                        children:
                                                                                                                            [
                                                                                                                                (0,
                                                                                                                                O.jsxs)(
                                                                                                                                    `span`,
                                                                                                                                    {
                                                                                                                                        children:
                                                                                                                                            [
                                                                                                                                                e.display_name,
                                                                                                                                                ` `,
                                                                                                                                                `(`,
                                                                                                                                                (
                                                                                                                                                    e.distance_meters /
                                                                                                                                                    1e3
                                                                                                                                                ).toFixed(
                                                                                                                                                    1,
                                                                                                                                                ),
                                                                                                                                                `km)`,
                                                                                                                                            ],
                                                                                                                                    },
                                                                                                                                ),
                                                                                                                                (0,
                                                                                                                                O.jsx)(
                                                                                                                                    f,
                                                                                                                                    {
                                                                                                                                        variant: `secondary`,
                                                                                                                                        children:
                                                                                                                                            e.score.toFixed(
                                                                                                                                                2,
                                                                                                                                            ),
                                                                                                                                    },
                                                                                                                                ),
                                                                                                                            ],
                                                                                                                    },
                                                                                                                    e.id,
                                                                                                                ),
                                                                                                        ),
                                                                                                },
                                                                                            )
                                                                                          : (0,
                                                                                            O.jsx)(
                                                                                                `p`,
                                                                                                {
                                                                                                    className: `text-xs text-muted-foreground`,
                                                                                                    children: `No ranked candidates in range; choose from approved workers below.`,
                                                                                                },
                                                                                            ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, O.jsx)(
                                                                        T,
                                                                        {
                                                                            booking:
                                                                                A,
                                                                            onlineWorkers:
                                                                                a,
                                                                            onClose:
                                                                                () =>
                                                                                    j(
                                                                                        null,
                                                                                    ),
                                                                        },
                                                                    ),
                                                                ],
                                                            },
                                                        ),
                                                    }),
                                                ],
                                            }),
                                        (0, O.jsx)(E, { workers: a }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                (0, O.jsx)(C, {
                    booking: B,
                    onlineWorkersCount: a.length,
                    candidates: M,
                    loadingCandidates: P,
                    onSearchWorkers: async () => {
                        if (B) {
                            F(!0);
                            try {
                                let e = await fetch(
                                    p.url({ query: { booking_id: B.id } }),
                                    { headers: { Accept: `application/json` } },
                                );
                                if (e.ok) {
                                    let t = await e.json();
                                    N(t.candidates ?? []);
                                }
                            } finally {
                                F(!1);
                            }
                        }
                    },
                    onClose: () => V(null),
                }),
            ],
        })
    );
}
k.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: u() },
        { title: `Live Dispatch`, href: s() },
    ],
};
export { k as default };
