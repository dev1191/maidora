import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './calendar-DiJhV7Yu.js';
import { t as r } from './createLucideIcon-i3ETMZdy.js';
import { t as i } from './clock-CBrVRhHk.js';
import { a, i as o, n as s, t as c } from './card-yu7HIpAT.js';
var l = r(`CalendarCheck2`, [
        [`path`, { d: `M8 2v4`, key: `1cmpym` }],
        [`path`, { d: `M16 2v4`, key: `4m81vk` }],
        [
            `path`,
            {
                d: `M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8`,
                key: `bce9hv`,
            },
        ],
        [`path`, { d: `M3 10h18`, key: `8toen8` }],
        [`path`, { d: `m16 20 2 2 4-4`, key: `13tcca` }],
    ]),
    u = r(`UserX`, [
        [
            `path`,
            { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` },
        ],
        [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
        [`line`, { x1: `17`, x2: `22`, y1: `8`, y2: `13`, key: `3nzzx3` }],
        [`line`, { x1: `22`, x2: `17`, y1: `8`, y2: `13`, key: `1swrse` }],
    ]),
    d = e(),
    f = t();
function p(e) {
    let t = (0, d.c)(15),
        { stats: r } = e,
        a;
    t[0] === r.total
        ? (a = t[1])
        : ((a = { title: `Total scheduled`, value: r.total, icon: n }),
          (t[0] = r.total),
          (t[1] = a));
    let o;
    t[2] === r.today
        ? (o = t[3])
        : ((o = { title: `Scheduled today`, value: r.today, icon: i }),
          (t[2] = r.today),
          (t[3] = o));
    let s;
    t[4] === r.confirmed
        ? (s = t[5])
        : ((s = { title: `Confirmed`, value: r.confirmed, icon: l }),
          (t[4] = r.confirmed),
          (t[5] = s));
    let c;
    t[6] === r.unassigned
        ? (c = t[7])
        : ((c = { title: `Pending assignment`, value: r.unassigned, icon: u }),
          (t[6] = r.unassigned),
          (t[7] = c));
    let p;
    t[8] !== a || t[9] !== o || t[10] !== s || t[11] !== c
        ? ((p = [a, o, s, c]),
          (t[8] = a),
          (t[9] = o),
          (t[10] = s),
          (t[11] = c),
          (t[12] = p))
        : (p = t[12]);
    let h = p,
        g;
    return (
        t[13] === h
            ? (g = t[14])
            : ((g = (0, f.jsx)(`div`, {
                  className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
                  children: h.map(m),
              })),
              (t[13] = h),
              (t[14] = g)),
        g
    );
}
function m(e) {
    return (0, f.jsxs)(
        c,
        {
            children: [
                (0, f.jsxs)(o, {
                    className: `flex flex-row items-center justify-between space-y-0 pb-2`,
                    children: [
                        (0, f.jsx)(a, {
                            className: `text-sm font-medium text-muted-foreground`,
                            children: e.title,
                        }),
                        (0, f.jsx)(e.icon, {
                            className: `size-4 text-muted-foreground`,
                        }),
                    ],
                }),
                (0, f.jsx)(s, {
                    children: (0, f.jsx)(`div`, {
                        className: `text-2xl font-bold`,
                        children: e.value,
                    }),
                }),
            ],
        },
        e.title,
    );
}
export { p as ScheduledBookingStats };
