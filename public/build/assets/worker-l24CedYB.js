import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { a as r, i, n as a, r as o, t as s } from './card-yu7HIpAT.js';
import { t as c } from './checkbox-C203fnkL.js';
var l = e(),
    u = t();
function d(e) {
    let t = (0, l.c)(38),
        { data: d, errors: f, onChange: p } = e,
        m;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, u.jsxs)(i, {
              children: [
                  (0, u.jsx)(r, { children: `Worker Settings` }),
                  (0, u.jsx)(o, {
                      children: `Control worker onboarding, document verification, and live availability thresholds.`,
                  }),
              ],
          })),
          (t[0] = m))
        : (m = t[0]);
    let h;
    t[1] === p
        ? (h = t[2])
        : ((h = (e) => p(`onboarding_enabled`, e === !0)),
          (t[1] = p),
          (t[2] = h));
    let g;
    t[3] !== d.onboarding_enabled || t[4] !== h
        ? ((g = (0, u.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, u.jsx)(c, {
                      checked: d.onboarding_enabled,
                      onCheckedChange: h,
                  }),
                  `Onboarding enabled`,
              ],
          })),
          (t[3] = d.onboarding_enabled),
          (t[4] = h),
          (t[5] = g))
        : (g = t[5]);
    let _;
    t[6] === p
        ? (_ = t[7])
        : ((_ = (e) => p(`require_training`, e === !0)),
          (t[6] = p),
          (t[7] = _));
    let v;
    t[8] !== d.require_training || t[9] !== _
        ? ((v = (0, u.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, u.jsx)(c, {
                      checked: d.require_training,
                      onCheckedChange: _,
                  }),
                  `Require training`,
              ],
          })),
          (t[8] = d.require_training),
          (t[9] = _),
          (t[10] = v))
        : (v = t[10]);
    let y;
    t[11] === p
        ? (y = t[12])
        : ((y = (e) => p(`auto_approve_documents`, e === !0)),
          (t[11] = p),
          (t[12] = y));
    let b;
    t[13] !== d.auto_approve_documents || t[14] !== y
        ? ((b = (0, u.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, u.jsx)(c, {
                      checked: d.auto_approve_documents,
                      onCheckedChange: y,
                  }),
                  `Auto-approve documents`,
              ],
          })),
          (t[13] = d.auto_approve_documents),
          (t[14] = y),
          (t[15] = b))
        : (b = t[15]);
    let x;
    t[16] !== g || t[17] !== v || t[18] !== b
        ? ((x = (0, u.jsxs)(`div`, {
              className: `flex flex-wrap gap-6`,
              children: [g, v, b],
          })),
          (t[16] = g),
          (t[17] = v),
          (t[18] = b),
          (t[19] = x))
        : (x = t[19]);
    let S = String(d.location_freshness_seconds),
        C;
    t[20] === p
        ? (C = t[21])
        : ((C = (e) =>
              p(`location_freshness_seconds`, Number(e.target.value) || 10)),
          (t[20] = p),
          (t[21] = C));
    let w;
    t[22] !== f.location_freshness_seconds || t[23] !== C || t[24] !== S
        ? ((w = (0, u.jsx)(n, {
              label: `Location Freshness (Seconds)`,
              type: `number`,
              min: `10`,
              max: `3600`,
              value: S,
              onChange: C,
              error: f.location_freshness_seconds,
          })),
          (t[22] = f.location_freshness_seconds),
          (t[23] = C),
          (t[24] = S),
          (t[25] = w))
        : (w = t[25]);
    let T = String(d.inactivity_offline_minutes),
        E;
    t[26] === p
        ? (E = t[27])
        : ((E = (e) =>
              p(`inactivity_offline_minutes`, Number(e.target.value) || 1)),
          (t[26] = p),
          (t[27] = E));
    let D;
    t[28] !== f.inactivity_offline_minutes || t[29] !== T || t[30] !== E
        ? ((D = (0, u.jsx)(n, {
              label: `Inactivity Offline Timeout (Minutes)`,
              type: `number`,
              min: `1`,
              max: `1440`,
              value: T,
              onChange: E,
              error: f.inactivity_offline_minutes,
          })),
          (t[28] = f.inactivity_offline_minutes),
          (t[29] = T),
          (t[30] = E),
          (t[31] = D))
        : (D = t[31]);
    let O;
    t[32] !== w || t[33] !== D
        ? ((O = (0, u.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [w, D],
          })),
          (t[32] = w),
          (t[33] = D),
          (t[34] = O))
        : (O = t[34]);
    let k;
    return (
        t[35] !== O || t[36] !== x
            ? ((k = (0, u.jsxs)(s, {
                  children: [
                      m,
                      (0, u.jsxs)(a, {
                          className: `space-y-4`,
                          children: [x, O],
                      }),
                  ],
              })),
              (t[35] = O),
              (t[36] = x),
              (t[37] = k))
            : (k = t[37]),
        k
    );
}
export { d as WorkerSettingsTab };
