import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n } from './dist-BbC2gxNI.js';
import { t as r } from './status-badge-Cl7L3ahM.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { I as a, u as o } from './app-vZQhOQgb.js';
import { a as s, i as c, n as l, r as u, t as d } from './card-yu7HIpAT.js';
var f = e(),
    p = t();
function m(e) {
    let t = (0, f.c)(7),
        { zones: m, selectedZoneId: h, onSelectZone: g } = e,
        _;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, p.jsxs)(c, {
              children: [
                  (0, p.jsx)(s, { children: `Configured Zones` }),
                  (0, p.jsx)(u, {
                      children: `Select a zone to inspect or adjust its geofence on the map.`,
                  }),
              ],
          })),
          (t[0] = _))
        : (_ = t[0]);
    let v;
    t[1] !== g || t[2] !== h || t[3] !== m
        ? ((v =
              m.length === 0
                  ? (0, p.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No service zones configured yet. Place a center pin on the map and create your first zone.`,
                    })
                  : m.map((e) => {
                        let t = e.id === h,
                            s =
                                Array.isArray(e.geometry) &&
                                e.geometry.length >= 3;
                        return (0, p.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-4 py-3.5 text-sm first:pt-0 last:pb-0 ${t ? `rounded-lg bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, p.jsxs)(`div`, {
                                        className: `min-w-0 space-y-1`,
                                        children: [
                                            (0, p.jsxs)(`div`, {
                                                className: `flex flex-wrap items-center gap-2`,
                                                children: [
                                                    (0, p.jsx)(`span`, {
                                                        className: `font-semibold`,
                                                        children: e.name,
                                                    }),
                                                    (0, p.jsx)(o, {
                                                        variant: `outline`,
                                                        children: e.code,
                                                    }),
                                                    (0, p.jsx)(o, {
                                                        variant: `secondary`,
                                                        children: s
                                                            ? `Polygon (${e.geometry?.length} pts)`
                                                            : `${e.dispatch_radius_km} km`,
                                                    }),
                                                    (0, p.jsx)(r, {
                                                        status: e.active
                                                            ? `active`
                                                            : `offline`,
                                                    }),
                                                ],
                                            }),
                                            (0, p.jsxs)(`div`, {
                                                className: `flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums`,
                                                children: [
                                                    (0, p.jsxs)(`span`, {
                                                        children: [
                                                            e.center_latitude,
                                                            `,`,
                                                            ` `,
                                                            e.center_longitude,
                                                        ],
                                                    }),
                                                    (0, p.jsx)(`span`, {
                                                        children: e.timezone,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, p.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [
                                            (0, p.jsx)(i, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: t
                                                    ? `default`
                                                    : `outline`,
                                                onClick: () => g(e.id),
                                                children: t
                                                    ? `Editing`
                                                    : `Edit on Map`,
                                            }),
                                            (0, p.jsx)(i, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `destructive`,
                                                onClick: () =>
                                                    n.put(
                                                        a.url(e.id),
                                                        {
                                                            name: e.name,
                                                            code: e.code,
                                                            center_latitude:
                                                                e.center_latitude,
                                                            center_longitude:
                                                                e.center_longitude,
                                                            dispatch_radius_km:
                                                                e.dispatch_radius_km,
                                                            geometry:
                                                                e.geometry ??
                                                                null,
                                                            timezone:
                                                                e.timezone,
                                                            active: !e.active,
                                                        },
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: e.active
                                                    ? `Disable`
                                                    : `Enable`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        );
                    })),
          (t[1] = g),
          (t[2] = h),
          (t[3] = m),
          (t[4] = v))
        : (v = t[4]);
    let y;
    return (
        t[5] === v
            ? (y = t[6])
            : ((y = (0, p.jsxs)(d, {
                  children: [
                      _,
                      (0, p.jsx)(l, {
                          className: `divide-y divide-border`,
                          children: v,
                      }),
                  ],
              })),
              (t[5] = v),
              (t[6] = y)),
        y
    );
}
export { m as ZoneListPartial };
