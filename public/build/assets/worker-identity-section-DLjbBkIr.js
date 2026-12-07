import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as r } from './app-phone-input-D6CJwixv.js';
import { t as i } from './app-uploader-Ypg0b1cb.js';
var a = e(),
    o = t();
function s(e) {
    let t = (0, a.c)(37),
        { data: s, errors: c, onChange: l, onAvatarChange: u } = e,
        d;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, o.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, o.jsx)(`h2`, {
                      className: `text-base font-semibold`,
                      children: `Identity & access`,
                  }),
                  (0, o.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Basic contact details used for worker app login and dispatch.`,
                  }),
              ],
          })),
          (t[0] = d))
        : (d = t[0]);
    let f;
    t[1] !== s.avatar || t[2] !== c.avatar || t[3] !== u
        ? ((f =
              u &&
              (0, o.jsx)(i, {
                  variant: `avatar`,
                  label: `Profile photo`,
                  value: s.avatar ?? null,
                  accept: `image/*`,
                  maxSizeMB: 2,
                  error: c.avatar,
                  onChange: u,
              })),
          (t[1] = s.avatar),
          (t[2] = c.avatar),
          (t[3] = u),
          (t[4] = f))
        : (f = t[4]);
    let p;
    t[5] === l
        ? (p = t[6])
        : ((p = (e) => l(`display_name`, e.target.value)),
          (t[5] = l),
          (t[6] = p));
    let m;
    t[7] !== s.display_name || t[8] !== c.display_name || t[9] !== p
        ? ((m = (0, o.jsx)(n, {
              id: `worker-name`,
              label: `Full name`,
              placeholder: `e.g. Chandra Kali`,
              value: s.display_name,
              onChange: p,
              error: c.display_name,
              required: !0,
          })),
          (t[7] = s.display_name),
          (t[8] = c.display_name),
          (t[9] = p),
          (t[10] = m))
        : (m = t[10]);
    let h;
    t[11] === l
        ? (h = t[12])
        : ((h = (e) => l(`phone`, e ?? ``)), (t[11] = l), (t[12] = h));
    let g;
    t[13] !== s.phone || t[14] !== c.phone || t[15] !== h
        ? ((g = (0, o.jsx)(r, {
              id: `worker-phone`,
              label: `Phone number`,
              value: s.phone,
              onChange: h,
              error: c.phone,
              required: !0,
          })),
          (t[13] = s.phone),
          (t[14] = c.phone),
          (t[15] = h),
          (t[16] = g))
        : (g = t[16]);
    let _;
    t[17] === l
        ? (_ = t[18])
        : ((_ = (e) => l(`email`, e.target.value)), (t[17] = l), (t[18] = _));
    let v;
    t[19] !== s.email || t[20] !== c.email || t[21] !== _
        ? ((v = (0, o.jsx)(n, {
              id: `worker-email`,
              label: `Email (optional)`,
              type: `email`,
              placeholder: `worker@example.com`,
              value: s.email,
              onChange: _,
              error: c.email,
          })),
          (t[19] = s.email),
          (t[20] = c.email),
          (t[21] = _),
          (t[22] = v))
        : (v = t[22]);
    let y;
    t[23] === l
        ? (y = t[24])
        : ((y = (e) => l(`password`, e.target.value)),
          (t[23] = l),
          (t[24] = y));
    let b;
    t[25] !== s.password || t[26] !== c.password || t[27] !== y
        ? ((b = (0, o.jsx)(n, {
              id: `worker-password`,
              label: `Password (optional)`,
              type: `password`,
              placeholder: `Auto-generated if left blank`,
              value: s.password,
              onChange: y,
              error: c.password,
          })),
          (t[25] = s.password),
          (t[26] = c.password),
          (t[27] = y),
          (t[28] = b))
        : (b = t[28]);
    let x;
    t[29] !== b || t[30] !== m || t[31] !== g || t[32] !== v
        ? ((x = (0, o.jsxs)(`div`, {
              className: `grid gap-4 md:grid-cols-2`,
              children: [m, g, v, b],
          })),
          (t[29] = b),
          (t[30] = m),
          (t[31] = g),
          (t[32] = v),
          (t[33] = x))
        : (x = t[33]);
    let S;
    return (
        t[34] !== x || t[35] !== f
            ? ((S = (0, o.jsxs)(`section`, {
                  className: `space-y-4 rounded-xl border bg-card p-6`,
                  children: [d, f, x],
              })),
              (t[34] = x),
              (t[35] = f),
              (t[36] = S))
            : (S = t[36]),
        S
    );
}
export { s as WorkerIdentitySection };
