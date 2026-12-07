import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i, r as a } from './dist-BbC2gxNI.js';
import { t as o } from './zone-geofence-map-DzLp__yq.js';
var s = t(),
    c = e(n(), 1),
    l = r(),
    u = () => {};
function d(e) {
    let t = (0, s.c)(33),
        { zones: n } = e,
        [r, d] = (0, c.useState)(n[0]?.id ?? null),
        p;
    t[0] !== r || t[1] !== n
        ? ((p = n.find((e) => e.id === r) ?? n[0] ?? null),
          (t[0] = r),
          (t[1] = n),
          (t[2] = p))
        : (p = t[2]);
    let m = p,
        h;
    t[3] === n ? (h = t[4]) : ((h = n.map(f)), (t[3] = n), (t[4] = h));
    let g = h,
        _;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, l.jsx)(i, { title: `Areas We Serve` })), (t[5] = _))
        : (_ = t[5]);
    let v;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = { '--i': 0 }), (t[6] = v))
        : (v = t[6]);
    let y;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, l.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.05] font-bold tracking-tight text-foreground [overflow-wrap:break-word]`,
              style: v,
              children: `Areas We Serve`,
          })),
          (t[7] = y))
        : (y = t[7]);
    let b;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = { '--i': 1 }), (t[8] = b))
        : (b = t[8]);
    let x;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, l.jsx)(`p`, {
              className: `hm-enter max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
              style: b,
              children: `We launch in focused zones to ensure fast arrival times and dependable worker availability.`,
          })),
          (t[9] = x))
        : (x = t[9]);
    let S;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, l.jsx)(a, {
              href: `/services`,
              className: `inline-flex h-11 items-center justify-center rounded-[10px] bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`,
              children: `Explore services`,
          })),
          (t[10] = S))
        : (S = t[10]);
    let C;
    t[11] !== m || t[12] !== n.length
        ? ((C =
              m &&
              (0, l.jsxs)(`span`, {
                  className: `num inline-flex h-11 items-center rounded-[10px] border border-border bg-secondary/60 px-4 text-xs font-medium text-foreground`,
                  children: [
                      n.length,
                      ` active`,
                      ` `,
                      n.length === 1 ? `zone` : `zones`,
                  ],
              })),
          (t[11] = m),
          (t[12] = n.length),
          (t[13] = C))
        : (C = t[13]);
    let w;
    t[14] === C
        ? (w = t[15])
        : ((w = (0, l.jsxs)(`div`, {
              className: `min-w-0 space-y-6 lg:col-span-5`,
              children: [
                  y,
                  x,
                  (0, l.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-3 pt-1`,
                      children: [S, C],
                  }),
              ],
          })),
          (t[14] = C),
          (t[15] = w));
    let T;
    t[16] !== g ||
    t[17] !== m?.center_latitude ||
    t[18] !== m?.center_longitude ||
    t[19] !== m?.dispatch_radius_km ||
    t[20] !== m?.geometry ||
    t[21] !== r ||
    t[22] !== n.length
        ? ((T = (0, l.jsx)(`div`, {
              className: `min-w-0 lg:col-span-7`,
              children:
                  n.length === 0
                      ? (0, l.jsx)(`div`, {
                            className: `rounded-[12px] border border-border bg-secondary/40 p-12 text-center text-sm text-muted-foreground`,
                            children: `Active service zones will be announced soon.`,
                        })
                      : (0, l.jsx)(`div`, {
                            className: `overflow-hidden rounded-[12px] border border-border bg-card`,
                            children: (0, l.jsx)(o, {
                                zones: g,
                                selectedZoneId: r,
                                drawMode: `select`,
                                draftCenter: {
                                    lat: Number(m?.center_latitude ?? 27.7172),
                                    lng: Number(m?.center_longitude ?? 85.324),
                                },
                                draftRadiusKm: Number(
                                    m?.dispatch_radius_km ?? 3,
                                ),
                                draftGeometry: m?.geometry ?? [],
                                onDrawModeChange: u,
                                onCenterChange: u,
                                onRadiusChange: u,
                                onGeometryChange: u,
                                onSelectZone: d,
                            }),
                        }),
          })),
          (t[16] = g),
          (t[17] = m?.center_latitude),
          (t[18] = m?.center_longitude),
          (t[19] = m?.dispatch_radius_km),
          (t[20] = m?.geometry),
          (t[21] = r),
          (t[22] = n.length),
          (t[23] = T))
        : (T = t[23]);
    let E;
    t[24] !== w || t[25] !== T
        ? ((E = (0, l.jsxs)(`section`, {
              className: `grid gap-10 lg:grid-cols-12 lg:items-center`,
              children: [w, T],
          })),
          (t[24] = w),
          (t[25] = T),
          (t[26] = E))
        : (E = t[26]);
    let D;
    t[27] !== r || t[28] !== n
        ? ((D =
              n.length > 0 &&
              (0, l.jsx)(`section`, {
                  'aria-label': `Service zones directory`,
                  children: (0, l.jsx)(`div`, {
                      className: `ruled`,
                      children: n.map((e, t) => {
                          let n = e.id === r;
                          return (0, l.jsxs)(
                              `button`,
                              {
                                  type: `button`,
                                  'aria-pressed': n,
                                  onClick: () => d(e.id),
                                  'data-reveal': ``,
                                  style: { '--i': t },
                                  className: `grid w-full gap-3 border-l-2 px-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:grid-cols-12 sm:items-center ${n ? `border-l-primary bg-secondary/50` : `border-l-transparent hover:bg-secondary/30`}`,
                                  children: [
                                      (0, l.jsx)(`h2`, {
                                          className: `text-xl font-bold text-foreground sm:col-span-5`,
                                          children: e.name,
                                      }),
                                      (0, l.jsxs)(`span`, {
                                          className: `num text-sm text-muted-foreground sm:col-span-3`,
                                          children: [`Code `, e.code],
                                      }),
                                      (0, l.jsxs)(`span`, {
                                          className: `num text-sm font-medium text-foreground sm:col-span-2`,
                                          children: [
                                              e.dispatch_radius_km,
                                              ` km radius`,
                                          ],
                                      }),
                                      (0, l.jsx)(`span`, {
                                          className: `text-sm text-muted-foreground sm:col-span-2 sm:text-right`,
                                          children: e.timezone,
                                      }),
                                  ],
                              },
                              e.id,
                          );
                      }),
                  }),
              })),
          (t[27] = r),
          (t[28] = n),
          (t[29] = D))
        : (D = t[29]);
    let O;
    return (
        t[30] !== E || t[31] !== D
            ? ((O = (0, l.jsxs)(l.Fragment, {
                  children: [
                      _,
                      (0, l.jsxs)(`div`, {
                          className: `mx-auto max-w-[1440px] space-y-16 px-4 py-12 sm:px-6 lg:px-12 lg:py-16`,
                          children: [E, D],
                      }),
                  ],
              })),
              (t[30] = E),
              (t[31] = D),
              (t[32] = O))
            : (O = t[32]),
        O
    );
}
function f(e) {
    return {
        ...e,
        active: !0,
        center_latitude: Number(e.center_latitude),
        center_longitude: Number(e.center_longitude),
        dispatch_radius_km: Number(e.dispatch_radius_km),
    };
}
export { d as default };
