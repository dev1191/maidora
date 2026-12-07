import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as r } from './app-select-DOtIdnTK.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { t as a } from './password-input-p64QwUsC.js';
import { a as o, i as s, n as c, r as l, t as u } from './card-yu7HIpAT.js';
import { t as d } from './label-DpFyToQa.js';
var f = e(),
    p = t();
function m(e) {
    let t = (0, f.c)(46),
        { data: m, errors: h, onChange: g } = e,
        _;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, p.jsxs)(s, {
              children: [
                  (0, p.jsx)(o, { children: `Email & SMTP Settings` }),
                  (0, p.jsx)(l, {
                      children: `Configure outgoing mail driver, SMTP credentials, and sender identity.`,
                  }),
              ],
          })),
          (t[0] = _))
        : (_ = t[0]);
    let v;
    t[1] === g
        ? (v = t[2])
        : ((v = (e) => g(`mailer`, e)), (t[1] = g), (t[2] = v));
    let y;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = [
              { value: `smtp`, label: `SMTP` },
              { value: `resend`, label: `Resend` },
              { value: `postmark`, label: `Postmark` },
              { value: `ses`, label: `Amazon SES` },
              { value: `mailgun`, label: `Mailgun` },
          ]),
          (t[3] = y))
        : (y = t[3]);
    let b;
    t[4] !== m.mailer || t[5] !== h.mailer || t[6] !== v
        ? ((b = (0, p.jsx)(r, {
              label: `Mailer`,
              value: m.mailer,
              onValueChange: v,
              options: y,
              error: h.mailer,
          })),
          (t[4] = m.mailer),
          (t[5] = h.mailer),
          (t[6] = v),
          (t[7] = b))
        : (b = t[7]);
    let x;
    t[8] !== m.encryption ||
    t[9] !== m.has_password ||
    t[10] !== m.host ||
    t[11] !== m.mailer ||
    t[12] !== m.password ||
    t[13] !== m.port ||
    t[14] !== m.username ||
    t[15] !== h.encryption ||
    t[16] !== h.host ||
    t[17] !== h.password ||
    t[18] !== h.port ||
    t[19] !== h.username ||
    t[20] !== g
        ? ((x =
              m.mailer === `smtp` &&
              (0, p.jsxs)(p.Fragment, {
                  children: [
                      (0, p.jsx)(n, {
                          label: `SMTP Host`,
                          placeholder: `smtp.mailgun.org`,
                          value: m.host,
                          onChange: (e) => g(`host`, e.target.value),
                          error: h.host,
                      }),
                      (0, p.jsx)(n, {
                          label: `SMTP Port`,
                          type: `number`,
                          min: `1`,
                          max: `65535`,
                          value: String(m.port),
                          onChange: (e) =>
                              g(`port`, Number(e.target.value) || 587),
                          error: h.port,
                      }),
                      (0, p.jsx)(n, {
                          label: `SMTP Username`,
                          placeholder: `postmaster@example.com`,
                          value: m.username,
                          onChange: (e) => g(`username`, e.target.value),
                          error: h.username,
                      }),
                      (0, p.jsxs)(`div`, {
                          className: `grid gap-2`,
                          children: [
                              (0, p.jsx)(d, {
                                  htmlFor: `email-password`,
                                  children: `SMTP Password`,
                              }),
                              (0, p.jsx)(a, {
                                  id: `email-password`,
                                  className: `h-10 rounded-[10px]`,
                                  value: m.password,
                                  placeholder: m.has_password
                                      ? `Leave blank to keep existing password`
                                      : `Enter SMTP password`,
                                  onChange: (e) =>
                                      g(`password`, e.target.value),
                              }),
                              (0, p.jsx)(i, { message: h.password }),
                          ],
                      }),
                      (0, p.jsx)(r, {
                          label: `Encryption`,
                          value: m.encryption || `none`,
                          onValueChange: (e) =>
                              g(`encryption`, e === `none` ? `` : e),
                          options: [
                              { value: `tls`, label: `TLS` },
                              { value: `ssl`, label: `SSL` },
                              { value: `none`, label: `None` },
                          ],
                          error: h.encryption,
                      }),
                  ],
              })),
          (t[8] = m.encryption),
          (t[9] = m.has_password),
          (t[10] = m.host),
          (t[11] = m.mailer),
          (t[12] = m.password),
          (t[13] = m.port),
          (t[14] = m.username),
          (t[15] = h.encryption),
          (t[16] = h.host),
          (t[17] = h.password),
          (t[18] = h.port),
          (t[19] = h.username),
          (t[20] = g),
          (t[21] = x))
        : (x = t[21]);
    let S;
    t[22] === g
        ? (S = t[23])
        : ((S = (e) => g(`from_address`, e.target.value)),
          (t[22] = g),
          (t[23] = S));
    let C;
    t[24] !== m.from_address || t[25] !== h.from_address || t[26] !== S
        ? ((C = (0, p.jsx)(n, {
              label: `From Address`,
              type: `email`,
              value: m.from_address,
              onChange: S,
              error: h.from_address,
          })),
          (t[24] = m.from_address),
          (t[25] = h.from_address),
          (t[26] = S),
          (t[27] = C))
        : (C = t[27]);
    let w;
    t[28] === g
        ? (w = t[29])
        : ((w = (e) => g(`from_name`, e.target.value)),
          (t[28] = g),
          (t[29] = w));
    let T;
    t[30] !== m.from_name || t[31] !== h.from_name || t[32] !== w
        ? ((T = (0, p.jsx)(n, {
              label: `From Name`,
              value: m.from_name,
              onChange: w,
              error: h.from_name,
          })),
          (t[30] = m.from_name),
          (t[31] = h.from_name),
          (t[32] = w),
          (t[33] = T))
        : (T = t[33]);
    let E;
    t[34] !== m.api_key ||
    t[35] !== m.has_api_key ||
    t[36] !== m.mailer ||
    t[37] !== h.api_key ||
    t[38] !== g
        ? ((E =
              [`resend`, `postmark`, `ses`, `mailgun`].includes(m.mailer) &&
              (0, p.jsxs)(`div`, {
                  className: `space-y-1.5 sm:col-span-3`,
                  children: [
                      (0, p.jsxs)(d, {
                          htmlFor: `email-api-key`,
                          children: [
                              `API Key`,
                              m.has_api_key ? ` (saved)` : ``,
                          ],
                      }),
                      (0, p.jsx)(a, {
                          id: `email-api-key`,
                          placeholder: m.has_api_key
                              ? `Leave blank to keep existing key`
                              : `re_...`,
                          value: m.api_key,
                          onChange: (e) => g(`api_key`, e.target.value),
                      }),
                      (0, p.jsx)(i, { message: h.api_key }),
                  ],
              })),
          (t[34] = m.api_key),
          (t[35] = m.has_api_key),
          (t[36] = m.mailer),
          (t[37] = h.api_key),
          (t[38] = g),
          (t[39] = E))
        : (E = t[39]);
    let D;
    return (
        t[40] !== E || t[41] !== b || t[42] !== x || t[43] !== C || t[44] !== T
            ? ((D = (0, p.jsxs)(u, {
                  children: [
                      _,
                      (0, p.jsxs)(c, {
                          className: `grid gap-4 sm:grid-cols-3`,
                          children: [b, x, C, T, E],
                      }),
                  ],
              })),
              (t[40] = E),
              (t[41] = b),
              (t[42] = x),
              (t[43] = C),
              (t[44] = T),
              (t[45] = D))
            : (D = t[45]),
        D
    );
}
export { m as EmailSettingsTab };
