import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { a as n, i as r, n as i, r as a, t as o } from './card-yu7HIpAT.js';
import { t as s } from './checkbox-C203fnkL.js';
var c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(26),
        { data: u, onChange: d } = e,
        f;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, l.jsxs)(r, {
              children: [
                  (0, l.jsx)(n, { children: `Notification Settings` }),
                  (0, l.jsx)(a, {
                      children: `Enable or disable push, SMS, and real-time notification channels across the platform.`,
                  }),
              ],
          })),
          (t[0] = f))
        : (f = t[0]);
    let p;
    t[1] === d
        ? (p = t[2])
        : ((p = (e) => d(`push_enabled`, e === !0)), (t[1] = d), (t[2] = p));
    let m;
    t[3] !== u.push_enabled || t[4] !== p
        ? ((m = (0, l.jsxs)(`label`, {
              className: `flex items-center gap-3 rounded-lg border p-3 text-sm`,
              children: [
                  (0, l.jsx)(s, {
                      checked: u.push_enabled,
                      onCheckedChange: p,
                  }),
                  `Push notifications enabled (FCM)`,
              ],
          })),
          (t[3] = u.push_enabled),
          (t[4] = p),
          (t[5] = m))
        : (m = t[5]);
    let h;
    t[6] === d
        ? (h = t[7])
        : ((h = (e) => d(`sms_enabled`, e === !0)), (t[6] = d), (t[7] = h));
    let g;
    t[8] !== u.sms_enabled || t[9] !== h
        ? ((g = (0, l.jsxs)(`label`, {
              className: `flex items-center gap-3 rounded-lg border p-3 text-sm`,
              children: [
                  (0, l.jsx)(s, { checked: u.sms_enabled, onCheckedChange: h }),
                  `SMS notifications enabled`,
              ],
          })),
          (t[8] = u.sms_enabled),
          (t[9] = h),
          (t[10] = g))
        : (g = t[10]);
    let _;
    t[11] === d
        ? (_ = t[12])
        : ((_ = (e) => d(`realtime_enabled`, e === !0)),
          (t[11] = d),
          (t[12] = _));
    let v;
    t[13] !== u.realtime_enabled || t[14] !== _
        ? ((v = (0, l.jsxs)(`label`, {
              className: `flex items-center gap-3 rounded-lg border p-3 text-sm`,
              children: [
                  (0, l.jsx)(s, {
                      checked: u.realtime_enabled,
                      onCheckedChange: _,
                  }),
                  `Realtime WebSocket broadcasts enabled`,
              ],
          })),
          (t[13] = u.realtime_enabled),
          (t[14] = _),
          (t[15] = v))
        : (v = t[15]);
    let y;
    t[16] === d
        ? (y = t[17])
        : ((y = (e) => d(`sms_fallback_for_offers`, e === !0)),
          (t[16] = d),
          (t[17] = y));
    let b;
    t[18] !== u.sms_fallback_for_offers || t[19] !== y
        ? ((b = (0, l.jsxs)(`label`, {
              className: `flex items-center gap-3 rounded-lg border p-3 text-sm`,
              children: [
                  (0, l.jsx)(s, {
                      checked: u.sms_fallback_for_offers,
                      onCheckedChange: y,
                  }),
                  `SMS fallback for worker job offers`,
              ],
          })),
          (t[18] = u.sms_fallback_for_offers),
          (t[19] = y),
          (t[20] = b))
        : (b = t[20]);
    let x;
    return (
        t[21] !== m || t[22] !== g || t[23] !== v || t[24] !== b
            ? ((x = (0, l.jsxs)(o, {
                  children: [
                      f,
                      (0, l.jsxs)(i, {
                          className: `grid gap-4 sm:grid-cols-2`,
                          children: [m, g, v, b],
                      }),
                  ],
              })),
              (t[21] = m),
              (t[22] = g),
              (t[23] = v),
              (t[24] = b),
              (t[25] = x))
            : (x = t[25]),
        x
    );
}
export { u as NotificationSettingsTab };
