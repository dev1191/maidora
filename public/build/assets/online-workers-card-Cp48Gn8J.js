import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './status-badge-Cl7L3ahM.js';
import { t as a } from './app-input-ZmafDdP4.js';
import { gn as o, hn as s, mn as c } from './app-vZQhOQgb.js';
import { a as l, i as u, n as d, t as f } from './card-yu7HIpAT.js';
var p = t(),
    m = e(n(), 1),
    h = r();
function g(e) {
    let t = (0, p.c)(20),
        { workers: n } = e,
        [r, i] = (0, m.useState)(``),
        o,
        s,
        c,
        g,
        v;
    if (t[0] !== r || t[1] !== n) {
        let e;
        t[7] === r
            ? (e = t[8])
            : ((e = (e) => {
                  let t = r.trim().toLowerCase();
                  return (
                      !t ||
                      e.display_name.toLowerCase().includes(t) ||
                      e.worker_code.toLowerCase().includes(t) ||
                      (e.phone ?? ``).toLowerCase().includes(t) ||
                      (e.home_zone_name ?? ``).toLowerCase().includes(t)
                  );
              }),
              (t[7] = r),
              (t[8] = e));
        let p = n.filter(e);
        s = f;
        let m;
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((m = (e) => i(e.target.value)), (t[9] = m))
            : (m = t[9]);
        let y;
        (t[10] === r
            ? (y = t[11])
            : ((y = (0, h.jsx)(a, {
                  placeholder: `Search worker name, code, or zone...`,
                  value: r,
                  onChange: m,
              })),
              (t[10] = r),
              (t[11] = y)),
            (v = (0, h.jsxs)(u, {
                className: `space-y-3`,
                children: [
                    (0, h.jsxs)(l, {
                        children: [`Online Workers (`, p.length, `)`],
                    }),
                    y,
                ],
            })),
            (o = d),
            (c = `max-h-[420px] space-y-3 overflow-y-auto`),
            (g =
                p.length === 0
                    ? (0, h.jsx)(`p`, {
                          className: `text-sm text-muted-foreground`,
                          children:
                              n.length === 0
                                  ? `No online workers right now.`
                                  : `No workers match your search.`,
                      })
                    : p.map(_)),
            (t[0] = r),
            (t[1] = n),
            (t[2] = o),
            (t[3] = s),
            (t[4] = c),
            (t[5] = g),
            (t[6] = v));
    } else ((o = t[2]), (s = t[3]), (c = t[4]), (g = t[5]), (v = t[6]));
    let y;
    t[12] !== o || t[13] !== c || t[14] !== g
        ? ((y = (0, h.jsx)(o, { className: c, children: g })),
          (t[12] = o),
          (t[13] = c),
          (t[14] = g),
          (t[15] = y))
        : (y = t[15]);
    let b;
    return (
        t[16] !== s || t[17] !== v || t[18] !== y
            ? ((b = (0, h.jsxs)(s, { children: [v, y] })),
              (t[16] = s),
              (t[17] = v),
              (t[18] = y),
              (t[19] = b))
            : (b = t[19]),
        b
    );
}
function _(e) {
    return (0, h.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between gap-3 rounded-lg border border-border p-3`,
            children: [
                (0, h.jsxs)(`div`, {
                    className: `flex min-w-0 items-center gap-3`,
                    children: [
                        (0, h.jsxs)(c, {
                            className: `h-9 w-9 shrink-0`,
                            children: [
                                (0, h.jsx)(o, {
                                    src: e.avatar_url ?? void 0,
                                    alt: e.display_name,
                                }),
                                (0, h.jsx)(s, {
                                    children: e.display_name
                                        .slice(0, 2)
                                        .toUpperCase(),
                                }),
                            ],
                        }),
                        (0, h.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                                (0, h.jsxs)(`p`, {
                                    className: `truncate text-sm font-medium text-foreground`,
                                    children: [
                                        e.display_name,
                                        ` (`,
                                        e.worker_code,
                                        `)`,
                                    ],
                                }),
                                (0, h.jsxs)(`p`, {
                                    className: `truncate text-xs text-muted-foreground tabular-nums`,
                                    children: [
                                        e.phone ? `${e.phone} — ` : ``,
                                        e.home_zone_name ?? `No home zone`,
                                        ` `,
                                        `— Rating`,
                                        ` `,
                                        e.rating_average.toFixed(1),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                (0, h.jsx)(i, { status: e.availability_status }),
            ],
        },
        e.id,
    );
}
export { g as OnlineWorkersCard };
