import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { o as ee } from './dist-BbC2gxNI.js';
import { t as te } from './pencil-CcfdWsuJ.js';
import { t as ne } from './status-badge-Cl7L3ahM.js';
import { t as n } from './app-button-DAWzg1RC.js';
import { t as r } from './app-input-ZmafDdP4.js';
import { t as i } from './app-select-DOtIdnTK.js';
import {
    a as re,
    i as ie,
    n as ae,
    r as oe,
    t as se,
} from './card-yu7HIpAT.js';
import { t as a } from './checkbox-C203fnkL.js';
import { t as o } from './label-DpFyToQa.js';
import { Ct as ce } from './app-vZQhOQgb.js';
var le = e(),
    s = t();
function c(e) {
    let t = (0, le.c)(88),
        { zoneRules: c, zones: d, services: f } = e,
        p = String(d[0]?.id ?? ``),
        m = String(f[0]?.id ?? ``),
        h;
    t[0] !== p || t[1] !== m
        ? ((h = {
              zone_id: p,
              service_id: m,
              active: !0,
              min_notice_minutes: `60`,
              instant_enabled: !0,
              scheduled_enabled: !0,
              capacity_limit: ``,
          }),
          (t[0] = p),
          (t[1] = m),
          (t[2] = h))
        : (h = t[2]);
    let g = ee(h),
        _;
    t[3] === g
        ? (_ = t[4])
        : ((_ = function (e) {
              g.setData({
                  zone_id: String(e.zone_id),
                  service_id: String(e.service_id),
                  active: e.active,
                  min_notice_minutes: String(e.min_notice_minutes),
                  instant_enabled: e.instant_enabled,
                  scheduled_enabled: e.scheduled_enabled,
                  capacity_limit:
                      e.capacity_limit === null ? `` : String(e.capacity_limit),
              });
          }),
          (t[3] = g),
          (t[4] = _));
    let v = _,
        y;
    t[5] === g
        ? (y = t[6])
        : ((y = function (e) {
              (e.preventDefault(), g.post(ce().url, { preserveScroll: !0 }));
          }),
          (t[5] = g),
          (t[6] = y));
    let b = y,
        x;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, s.jsxs)(ie, {
              children: [
                  (0, s.jsx)(re, {
                      className: `text-base`,
                      children: `Zone Service Availability`,
                  }),
                  (0, s.jsx)(oe, {
                      children: `Enable or restrict instant and scheduled bookings per zone.`,
                  }),
              ],
          })),
          (t[7] = x))
        : (x = t[7]);
    let S = g.data.zone_id,
        C;
    t[8] === g
        ? (C = t[9])
        : ((C = (e) => g.setData(`zone_id`, e)), (t[8] = g), (t[9] = C));
    let w;
    t[10] === d ? (w = t[11]) : ((w = d.map(u)), (t[10] = d), (t[11] = w));
    let T;
    t[12] !== g.data.zone_id ||
    t[13] !== g.errors.zone_id ||
    t[14] !== C ||
    t[15] !== w
        ? ((T = (0, s.jsx)(i, {
              label: `Zone`,
              value: S,
              onValueChange: C,
              options: w,
              error: g.errors.zone_id,
          })),
          (t[12] = g.data.zone_id),
          (t[13] = g.errors.zone_id),
          (t[14] = C),
          (t[15] = w),
          (t[16] = T))
        : (T = t[16]);
    let E = g.data.service_id,
        D;
    t[17] === g
        ? (D = t[18])
        : ((D = (e) => g.setData(`service_id`, e)), (t[17] = g), (t[18] = D));
    let O;
    t[19] === f ? (O = t[20]) : ((O = f.map(l)), (t[19] = f), (t[20] = O));
    let k;
    t[21] !== g.data.service_id ||
    t[22] !== g.errors.service_id ||
    t[23] !== D ||
    t[24] !== O
        ? ((k = (0, s.jsx)(i, {
              label: `Service`,
              value: E,
              onValueChange: D,
              options: O,
              error: g.errors.service_id,
          })),
          (t[21] = g.data.service_id),
          (t[22] = g.errors.service_id),
          (t[23] = D),
          (t[24] = O),
          (t[25] = k))
        : (k = t[25]);
    let A;
    t[26] !== T || t[27] !== k
        ? ((A = (0, s.jsxs)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [T, k],
          })),
          (t[26] = T),
          (t[27] = k),
          (t[28] = A))
        : (A = t[28]);
    let j;
    t[29] === g
        ? (j = t[30])
        : ((j = (e) => g.setData(`min_notice_minutes`, e.target.value)),
          (t[29] = g),
          (t[30] = j));
    let M;
    t[31] !== g.data.min_notice_minutes ||
    t[32] !== g.errors.min_notice_minutes ||
    t[33] !== j
        ? ((M = (0, s.jsx)(r, {
              label: `Min Notice (mins)`,
              type: `number`,
              min: `0`,
              value: g.data.min_notice_minutes,
              onChange: j,
              error: g.errors.min_notice_minutes,
          })),
          (t[31] = g.data.min_notice_minutes),
          (t[32] = g.errors.min_notice_minutes),
          (t[33] = j),
          (t[34] = M))
        : (M = t[34]);
    let N;
    t[35] === g
        ? (N = t[36])
        : ((N = (e) => g.setData(`capacity_limit`, e.target.value)),
          (t[35] = g),
          (t[36] = N));
    let P;
    t[37] !== g.data.capacity_limit ||
    t[38] !== g.errors.capacity_limit ||
    t[39] !== N
        ? ((P = (0, s.jsx)(r, {
              label: `Capacity Limit (optional)`,
              type: `number`,
              min: `1`,
              placeholder: `Unlimited`,
              value: g.data.capacity_limit,
              onChange: N,
              error: g.errors.capacity_limit,
          })),
          (t[37] = g.data.capacity_limit),
          (t[38] = g.errors.capacity_limit),
          (t[39] = N),
          (t[40] = P))
        : (P = t[40]);
    let F;
    t[41] !== M || t[42] !== P
        ? ((F = (0, s.jsxs)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [M, P],
          })),
          (t[41] = M),
          (t[42] = P),
          (t[43] = F))
        : (F = t[43]);
    let I;
    t[44] === g
        ? (I = t[45])
        : ((I = (e) => g.setData(`active`, e === !0)),
          (t[44] = g),
          (t[45] = I));
    let L;
    t[46] !== g.data.active || t[47] !== I
        ? ((L = (0, s.jsx)(a, { checked: g.data.active, onCheckedChange: I })),
          (t[46] = g.data.active),
          (t[47] = I),
          (t[48] = L))
        : (L = t[48]);
    let R;
    t[49] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, s.jsx)(o, {
              className: `cursor-pointer font-normal`,
              children: `Active`,
          })),
          (t[49] = R))
        : (R = t[49]);
    let z;
    t[50] === L
        ? (z = t[51])
        : ((z = (0, s.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-2 text-sm`,
              children: [L, R],
          })),
          (t[50] = L),
          (t[51] = z));
    let B;
    t[52] === g
        ? (B = t[53])
        : ((B = (e) => g.setData(`instant_enabled`, e === !0)),
          (t[52] = g),
          (t[53] = B));
    let V;
    t[54] !== g.data.instant_enabled || t[55] !== B
        ? ((V = (0, s.jsx)(a, {
              checked: g.data.instant_enabled,
              onCheckedChange: B,
          })),
          (t[54] = g.data.instant_enabled),
          (t[55] = B),
          (t[56] = V))
        : (V = t[56]);
    let H;
    t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, s.jsx)(o, {
              className: `cursor-pointer font-normal`,
              children: `Instant`,
          })),
          (t[57] = H))
        : (H = t[57]);
    let U;
    t[58] === V
        ? (U = t[59])
        : ((U = (0, s.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-2 text-sm`,
              children: [V, H],
          })),
          (t[58] = V),
          (t[59] = U));
    let W;
    t[60] === g
        ? (W = t[61])
        : ((W = (e) => g.setData(`scheduled_enabled`, e === !0)),
          (t[60] = g),
          (t[61] = W));
    let G;
    t[62] !== g.data.scheduled_enabled || t[63] !== W
        ? ((G = (0, s.jsx)(a, {
              checked: g.data.scheduled_enabled,
              onCheckedChange: W,
          })),
          (t[62] = g.data.scheduled_enabled),
          (t[63] = W),
          (t[64] = G))
        : (G = t[64]);
    let K;
    t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, s.jsx)(o, {
              className: `cursor-pointer font-normal`,
              children: `Scheduled`,
          })),
          (t[65] = K))
        : (K = t[65]);
    let q;
    t[66] === G
        ? (q = t[67])
        : ((q = (0, s.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-2 text-sm`,
              children: [G, K],
          })),
          (t[66] = G),
          (t[67] = q));
    let J;
    t[68] !== z || t[69] !== U || t[70] !== q
        ? ((J = (0, s.jsxs)(`div`, {
              className: `flex flex-wrap gap-4`,
              children: [z, U, q],
          })),
          (t[68] = z),
          (t[69] = U),
          (t[70] = q),
          (t[71] = J))
        : (J = t[71]);
    let Y;
    t[72] === g.processing
        ? (Y = t[73])
        : ((Y = (0, s.jsx)(n, {
              type: `submit`,
              size: `sm`,
              disabled: g.processing,
              children: `Save Zone Rule`,
          })),
          (t[72] = g.processing),
          (t[73] = Y));
    let X;
    t[74] !== b || t[75] !== A || t[76] !== F || t[77] !== J || t[78] !== Y
        ? ((X = (0, s.jsxs)(`form`, {
              onSubmit: b,
              className: `space-y-4`,
              children: [A, F, J, Y],
          })),
          (t[74] = b),
          (t[75] = A),
          (t[76] = F),
          (t[77] = J),
          (t[78] = Y),
          (t[79] = X))
        : (X = t[79]);
    let Z;
    t[80] !== v || t[81] !== c
        ? ((Z =
              c.length === 0
                  ? (0, s.jsx)(`p`, {
                        className: `py-4 text-sm text-muted-foreground`,
                        children: `No zone availability rules configured yet.`,
                    })
                  : c.map((e) =>
                        (0, s.jsxs)(
                            `div`,
                            {
                                className: `flex items-center justify-between gap-3 py-3 last:pb-0`,
                                children: [
                                    (0, s.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [
                                            (0, s.jsxs)(`p`, {
                                                className: `truncate text-sm font-medium text-foreground`,
                                                children: [
                                                    e.service_name ?? `Service`,
                                                    ` —`,
                                                    ` `,
                                                    e.zone_name ?? `Zone`,
                                                ],
                                            }),
                                            (0, s.jsxs)(`p`, {
                                                className: `text-xs text-muted-foreground tabular-nums`,
                                                children: [
                                                    `Notice `,
                                                    e.min_notice_minutes,
                                                    `m,`,
                                                    ` `,
                                                    e.instant_enabled
                                                        ? `Instant`
                                                        : `No Instant`,
                                                    `,`,
                                                    ` `,
                                                    e.scheduled_enabled
                                                        ? `Scheduled`
                                                        : `No Scheduled`,
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, s.jsxs)(`div`, {
                                        className: `flex shrink-0 items-center gap-2`,
                                        children: [
                                            (0, s.jsx)(ne, {
                                                status: e.active
                                                    ? `active`
                                                    : `inactive`,
                                            }),
                                            (0, s.jsx)(n, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `ghost`,
                                                onClick: () => v(e),
                                                title: `Edit`,
                                                children: (0, s.jsx)(te, {
                                                    className: `h-3.5 w-3.5`,
                                                }),
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[80] = v),
          (t[81] = c),
          (t[82] = Z))
        : (Z = t[82]);
    let Q;
    t[83] === Z
        ? (Q = t[84])
        : ((Q = (0, s.jsx)(`div`, {
              className: `divide-y divide-border border-t border-border pt-2`,
              children: Z,
          })),
          (t[83] = Z),
          (t[84] = Q));
    let $;
    return (
        t[85] !== X || t[86] !== Q
            ? (($ = (0, s.jsxs)(se, {
                  children: [
                      x,
                      (0, s.jsxs)(ae, {
                          className: `space-y-6`,
                          children: [X, Q],
                      }),
                  ],
              })),
              (t[85] = X),
              (t[86] = Q),
              (t[87] = $))
            : ($ = t[87]),
        $
    );
}
function l(e) {
    return { value: String(e.id), label: e.name };
}
function u(e) {
    return { value: String(e.id), label: e.name };
}
export { c as ZoneAvailabilityCard };
