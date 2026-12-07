import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n } from './dist-BbC2gxNI.js';
import { i as r, n as i, r as a, t as o } from './tabs-JYgNGsfg.js';
import { PricingRulesCard as s } from './pricing-rules-card-Cxkzkvyz.js';
import { ZoneAvailabilityCard as c } from './zone-availability-card-CGtQ1ZTy.js';
var l = e(),
    u = t();
function d(e) {
    let t = (0, l.c)(21),
        { zoneRules: d, pricingRules: f, zones: p, services: m } = e,
        h;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, u.jsx)(n, { title: `Zone Pricing & Availability` })),
          (t[0] = h))
        : (h = t[0]);
    let g;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, u.jsxs)(`div`, {
              className: `border-b border-border pb-5`,
              children: [
                  (0, u.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight text-foreground`,
                      children: `Zone Pricing & Service Availability`,
                  }),
                  (0, u.jsx)(`p`, {
                      className: `mt-1 text-sm text-muted-foreground`,
                      children: `Control which services are active per zone and override global Pricing & Tax Settings for specific zones or services.`,
                  }),
              ],
          })),
          (t[1] = g))
        : (g = t[1]);
    let _;
    t[2] === d.length
        ? (_ = t[3])
        : ((_ = (0, u.jsxs)(r, {
              value: `availability`,
              children: [`Zone Availability (`, d.length, `)`],
          })),
          (t[2] = d.length),
          (t[3] = _));
    let v;
    t[4] === f.length
        ? (v = t[5])
        : ((v = (0, u.jsxs)(r, {
              value: `pricing`,
              children: [`Pricing Overrides (`, f.length, `)`],
          })),
          (t[4] = f.length),
          (t[5] = v));
    let y;
    t[6] !== _ || t[7] !== v
        ? ((y = (0, u.jsxs)(a, { children: [_, v] })),
          (t[6] = _),
          (t[7] = v),
          (t[8] = y))
        : (y = t[8]);
    let b;
    t[9] !== m || t[10] !== d || t[11] !== p
        ? ((b = (0, u.jsx)(i, {
              value: `availability`,
              children: (0, u.jsx)(c, { zoneRules: d, zones: p, services: m }),
          })),
          (t[9] = m),
          (t[10] = d),
          (t[11] = p),
          (t[12] = b))
        : (b = t[12]);
    let x;
    t[13] !== f || t[14] !== m || t[15] !== p
        ? ((x = (0, u.jsx)(i, {
              value: `pricing`,
              children: (0, u.jsx)(s, {
                  pricingRules: f,
                  zones: p,
                  services: m,
              }),
          })),
          (t[13] = f),
          (t[14] = m),
          (t[15] = p),
          (t[16] = x))
        : (x = t[16]);
    let S;
    return (
        t[17] !== y || t[18] !== b || t[19] !== x
            ? ((S = (0, u.jsxs)(u.Fragment, {
                  children: [
                      h,
                      (0, u.jsxs)(`div`, {
                          className: `mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [
                              g,
                              (0, u.jsxs)(o, {
                                  defaultValue: `availability`,
                                  className: `space-y-4`,
                                  children: [y, b, x],
                              }),
                          ],
                      }),
                  ],
              })),
              (t[17] = y),
              (t[18] = b),
              (t[19] = x),
              (t[20] = S))
            : (S = t[20]),
        S
    );
}
export { d as default };
