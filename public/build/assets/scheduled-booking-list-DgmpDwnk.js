import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { r as n } from './dist-BbC2gxNI.js';
import { t as r } from './app-button-DAWzg1RC.js';
import { t as i } from './status-badge-Cl7L3ahM.js';
import { t as a } from './data-table-pagination-Bin332nW.js';
import { a as o, i as s, n as c, t as l } from './card-yu7HIpAT.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(8),
        { bookings: n } = e,
        r;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, d.jsx)(s, {
              children: (0, d.jsx)(o, { children: `Scheduled bookings` }),
          })),
          (t[0] = r))
        : (r = t[0]);
    let i;
    t[1] === n.data
        ? (i = t[2])
        : ((i =
              n.data.length === 0
                  ? (0, d.jsx)(`p`, {
                        className: `py-8 text-center text-sm text-muted-foreground`,
                        children: `No scheduled bookings found.`,
                    })
                  : (0, d.jsx)(`div`, {
                        className: `overflow-x-auto`,
                        children: (0, d.jsxs)(`table`, {
                            className: `w-full text-left text-sm`,
                            children: [
                                (0, d.jsx)(`thead`, {
                                    children: (0, d.jsxs)(`tr`, {
                                        className: `border-b text-muted-foreground`,
                                        children: [
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Booking #`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Customer`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Zone`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Scheduled for`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Duration`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Status`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 pr-4 font-medium`,
                                                children: `Amount`,
                                            }),
                                            (0, d.jsx)(`th`, {
                                                className: `py-2 text-right font-medium`,
                                                children: `Action`,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, d.jsx)(`tbody`, {
                                    children: n.data.map(p),
                                }),
                            ],
                        }),
                    })),
          (t[1] = n.data),
          (t[2] = i));
    let f;
    t[3] === n
        ? (f = t[4])
        : ((f = (0, d.jsx)(a, { paginated: n })), (t[3] = n), (t[4] = f));
    let m;
    return (
        t[5] !== i || t[6] !== f
            ? ((m = (0, d.jsxs)(l, {
                  children: [
                      r,
                      (0, d.jsxs)(c, {
                          className: `space-y-4`,
                          children: [i, f],
                      }),
                  ],
              })),
              (t[5] = i),
              (t[6] = f),
              (t[7] = m))
            : (m = t[7]),
        m
    );
}
function p(e) {
    return (0, d.jsxs)(
        `tr`,
        {
            className: `border-b last:border-0`,
            children: [
                (0, d.jsx)(`td`, {
                    className: `py-3 pr-4 font-medium`,
                    children: e.booking_number,
                }),
                (0, d.jsxs)(`td`, {
                    className: `py-3 pr-4`,
                    children: [
                        (0, d.jsx)(`div`, {
                            children: e.customer_name ?? `Guest`,
                        }),
                        (0, d.jsx)(`div`, {
                            className: `text-xs text-muted-foreground`,
                            children: e.customer_phone ?? `—`,
                        }),
                    ],
                }),
                (0, d.jsx)(`td`, {
                    className: `py-3 pr-4`,
                    children: e.zone ?? `—`,
                }),
                (0, d.jsx)(`td`, {
                    className: `py-3 pr-4`,
                    children: e.scheduled_for ?? `—`,
                }),
                (0, d.jsxs)(`td`, {
                    className: `py-3 pr-4`,
                    children: [e.duration_minutes, ` min`],
                }),
                (0, d.jsx)(`td`, {
                    className: `py-3 pr-4`,
                    children: (0, d.jsx)(i, { status: e.status }),
                }),
                (0, d.jsxs)(`td`, {
                    className: `py-3 pr-4`,
                    children: [`₹`, e.total_amount.toFixed(2)],
                }),
                (0, d.jsx)(`td`, {
                    className: `py-3 text-right`,
                    children: (0, d.jsx)(r, {
                        variant: `outline`,
                        size: `sm`,
                        asChild: !0,
                        children: (0, d.jsx)(n, {
                            href: `/admin/bookings/${e.id}`,
                            children: `View`,
                        }),
                    }),
                }),
            ],
        },
        e.id,
    );
}
export { f as ScheduledBookingList };
