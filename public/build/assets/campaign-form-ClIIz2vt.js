import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './plus-Dy-yH_lE.js';
import { t as ee } from './save-DbdcPGa9.js';
import { kn as te } from './app-vZQhOQgb.js';
import { t as ne } from './app-button-DAWzg1RC.js';
import { t as re } from './app-date-picker-B06xkZSA.js';
import { t as ie } from './app-input-ZmafDdP4.js';
import { t as r } from './app-select-DOtIdnTK.js';
import { t as ae } from './app-uploader-Ypg0b1cb.js';
import { t as oe } from './input-error-CZqAxwrS.js';
import { a as se, i as ce, n as le, t as ue } from './card-yu7HIpAT.js';
import { t as de } from './checkbox-C203fnkL.js';
import { t as fe } from './label-DpFyToQa.js';
var pe = e(),
    i = t(),
    me = [
        { value: `all_customers`, label: `All Customers` },
        { value: `new_customers`, label: `New Customers` },
        { value: `repeat_customers`, label: `Repeat Customers` },
        { value: `inactive_customers`, label: `Inactive Customers` },
        { value: `all_workers`, label: `All Workers` },
        { value: `active_workers`, label: `Active Workers` },
        { value: `inactive_workers`, label: `Inactive Workers` },
        { value: `all_users`, label: `All Users (Customers & Workers)` },
    ];
function a(e) {
    let t = (0, pe.c)(133),
        {
            form: a,
            editingId: o,
            existingImageUrl: ge,
            coupons: _e,
            zones: s,
            channels: c,
            statuses: ve,
            onSubmit: ye,
            onReset: l,
        } = e,
        u;
    t[0] === a
        ? (u = t[1])
        : ((u = (e, t) => {
              let n = a.data.zone_ids;
              a.setData(
                  `zone_ids`,
                  t ? Array.from(new Set([...n, e])) : n.filter((t) => t !== e),
              );
          }),
          (t[0] = a),
          (t[1] = u));
    let be = u,
        d = o === null ? `Create Campaign` : `Edit Campaign`,
        f;
    t[2] === d
        ? (f = t[3])
        : ((f = (0, i.jsx)(se, { children: d })), (t[2] = d), (t[3] = f));
    let p;
    t[4] !== o || t[5] !== l
        ? ((p =
              o !== null &&
              (0, i.jsx)(ne, {
                  type: `button`,
                  size: `sm`,
                  variant: `ghost`,
                  icon: (0, i.jsx)(n, { className: `h-4 w-4` }),
                  onClick: l,
                  children: `New`,
              })),
          (t[4] = o),
          (t[5] = l),
          (t[6] = p))
        : (p = t[6]);
    let m;
    t[7] !== f || t[8] !== p
        ? ((m = (0, i.jsxs)(ce, {
              className: `flex flex-row items-center justify-between space-y-0`,
              children: [f, p],
          })),
          (t[7] = f),
          (t[8] = p),
          (t[9] = m))
        : (m = t[9]);
    let h;
    t[10] === a
        ? (h = t[11])
        : ((h = (e) => a.setData(`name`, e.target.value)),
          (t[10] = a),
          (t[11] = h));
    let g;
    t[12] !== a.data.name || t[13] !== a.errors.name || t[14] !== h
        ? ((g = (0, i.jsx)(ie, {
              id: `campaign-name`,
              label: `Name`,
              value: a.data.name,
              onChange: h,
              placeholder: `Monsoon Deep Clean`,
              error: a.errors.name,
          })),
          (t[12] = a.data.name),
          (t[13] = a.errors.name),
          (t[14] = h),
          (t[15] = g))
        : (g = t[15]);
    let _;
    t[16] === a
        ? (_ = t[17])
        : ((_ = (e) => a.setData(`code`, e.target.value.toUpperCase())),
          (t[16] = a),
          (t[17] = _));
    let v;
    t[18] !== a.data.code || t[19] !== a.errors.code || t[20] !== _
        ? ((v = (0, i.jsx)(ie, {
              id: `campaign-code`,
              label: `Code`,
              value: a.data.code,
              onChange: _,
              placeholder: `MONSOON26`,
              error: a.errors.code,
          })),
          (t[18] = a.data.code),
          (t[19] = a.errors.code),
          (t[20] = _),
          (t[21] = v))
        : (v = t[21]);
    let y;
    t[22] !== g || t[23] !== v
        ? ((y = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [g, v],
          })),
          (t[22] = g),
          (t[23] = v),
          (t[24] = y))
        : (y = t[24]);
    let b;
    t[25] === a
        ? (b = t[26])
        : ((b = (e) => a.setData(`channel`, e)), (t[25] = a), (t[26] = b));
    let x;
    t[27] !== c ||
    t[28] !== a.data.channel ||
    t[29] !== a.errors.channel ||
    t[30] !== b
        ? ((x = (0, i.jsx)(r, {
              id: `campaign-channel`,
              label: `Channel`,
              value: a.data.channel,
              onValueChange: b,
              options: c,
              error: a.errors.channel,
          })),
          (t[27] = c),
          (t[28] = a.data.channel),
          (t[29] = a.errors.channel),
          (t[30] = b),
          (t[31] = x))
        : (x = t[31]);
    let S;
    t[32] === a
        ? (S = t[33])
        : ((S = (e) => a.setData(`status`, e)), (t[32] = a), (t[33] = S));
    let C;
    t[34] !== a.data.status ||
    t[35] !== a.errors.status ||
    t[36] !== ve ||
    t[37] !== S
        ? ((C = (0, i.jsx)(r, {
              id: `campaign-status`,
              label: `Status`,
              value: a.data.status,
              onValueChange: S,
              options: ve,
              error: a.errors.status,
          })),
          (t[34] = a.data.status),
          (t[35] = a.errors.status),
          (t[36] = ve),
          (t[37] = S),
          (t[38] = C))
        : (C = t[38]);
    let w;
    t[39] !== x || t[40] !== C
        ? ((w = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [x, C],
          })),
          (t[39] = x),
          (t[40] = C),
          (t[41] = w))
        : (w = t[41]);
    let T;
    t[42] === a
        ? (T = t[43])
        : ((T = (e) => a.setData(`audience_type`, e)),
          (t[42] = a),
          (t[43] = T));
    let E;
    t[44] !== a.data.audience_type ||
    t[45] !== a.errors.audience_type ||
    t[46] !== T
        ? ((E = (0, i.jsx)(r, {
              id: `campaign-audience`,
              label: `Audience`,
              value: a.data.audience_type,
              onValueChange: T,
              options: me,
              error: a.errors.audience_type,
          })),
          (t[44] = a.data.audience_type),
          (t[45] = a.errors.audience_type),
          (t[46] = T),
          (t[47] = E))
        : (E = t[47]);
    let xe = a.data.coupon_id || `none`,
        D;
    t[48] === a
        ? (D = t[49])
        : ((D = (e) => a.setData(`coupon_id`, e === `none` ? `` : e)),
          (t[48] = a),
          (t[49] = D));
    let O;
    t[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = { value: `none`, label: `None` }), (t[50] = O))
        : (O = t[50]);
    let k;
    t[51] === _e
        ? (k = t[52])
        : ((k = [O, ..._e.map(he)]), (t[51] = _e), (t[52] = k));
    let A;
    t[53] !== a.errors.coupon_id || t[54] !== xe || t[55] !== D || t[56] !== k
        ? ((A = (0, i.jsx)(r, {
              id: `campaign-coupon`,
              label: `Linked Coupon`,
              value: xe,
              onValueChange: D,
              options: k,
              error: a.errors.coupon_id,
          })),
          (t[53] = a.errors.coupon_id),
          (t[54] = xe),
          (t[55] = D),
          (t[56] = k),
          (t[57] = A))
        : (A = t[57]);
    let j;
    t[58] !== E || t[59] !== A
        ? ((j = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [E, A],
          })),
          (t[58] = E),
          (t[59] = A),
          (t[60] = j))
        : (j = t[60]);
    let M;
    t[61] === a
        ? (M = t[62])
        : ((M = (e) => a.setData(`subject`, e.target.value)),
          (t[61] = a),
          (t[62] = M));
    let N;
    t[63] !== a.data.subject || t[64] !== a.errors.subject || t[65] !== M
        ? ((N = (0, i.jsx)(ie, {
              id: `campaign-subject`,
              label: `Subject / Title`,
              value: a.data.subject,
              onChange: M,
              placeholder: `Optional email or push title`,
              error: a.errors.subject,
          })),
          (t[63] = a.data.subject),
          (t[64] = a.errors.subject),
          (t[65] = M),
          (t[66] = N))
        : (N = t[66]);
    let P;
    t[67] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, i.jsx)(fe, {
              htmlFor: `campaign-message`,
              children: `Message`,
          })),
          (t[67] = P))
        : (P = t[67]);
    let F;
    t[68] === a
        ? (F = t[69])
        : ((F = (e) => a.setData(`message`, e.target.value)),
          (t[68] = a),
          (t[69] = F));
    let I;
    t[70] !== a.data.message || t[71] !== F
        ? ((I = (0, i.jsx)(`textarea`, {
              id: `campaign-message`,
              rows: 3,
              value: a.data.message,
              onChange: F,
              placeholder: `Write the promotional message...`,
              className: `w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25`,
          })),
          (t[70] = a.data.message),
          (t[71] = F),
          (t[72] = I))
        : (I = t[72]);
    let L;
    t[73] === a.errors.message
        ? (L = t[74])
        : ((L = (0, i.jsx)(oe, { message: a.errors.message })),
          (t[73] = a.errors.message),
          (t[74] = L));
    let R;
    t[75] !== I || t[76] !== L
        ? ((R = (0, i.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [P, I, L],
          })),
          (t[75] = I),
          (t[76] = L),
          (t[77] = R))
        : (R = t[77]);
    let z;
    t[78] === a
        ? (z = t[79])
        : ((z = (e) => a.setData(`starts_at`, e)), (t[78] = a), (t[79] = z));
    let B;
    t[80] !== a.data.starts_at || t[81] !== a.errors.starts_at || t[82] !== z
        ? ((B = (0, i.jsx)(re, {
              id: `campaign-starts-at`,
              label: `Starts At`,
              withTime: !0,
              clearable: !0,
              placeholder: `Optional start`,
              value: a.data.starts_at,
              onChange: z,
              error: a.errors.starts_at,
          })),
          (t[80] = a.data.starts_at),
          (t[81] = a.errors.starts_at),
          (t[82] = z),
          (t[83] = B))
        : (B = t[83]);
    let V;
    t[84] === a
        ? (V = t[85])
        : ((V = (e) => a.setData(`ends_at`, e)), (t[84] = a), (t[85] = V));
    let H;
    t[86] !== a.data.ends_at || t[87] !== a.errors.ends_at || t[88] !== V
        ? ((H = (0, i.jsx)(re, {
              id: `campaign-ends-at`,
              label: `Ends At`,
              withTime: !0,
              clearable: !0,
              placeholder: `Optional end`,
              value: a.data.ends_at,
              onChange: V,
              error: a.errors.ends_at,
          })),
          (t[86] = a.data.ends_at),
          (t[87] = a.errors.ends_at),
          (t[88] = V),
          (t[89] = H))
        : (H = t[89]);
    let U;
    t[90] !== B || t[91] !== H
        ? ((U = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [B, H],
          })),
          (t[90] = B),
          (t[91] = H),
          (t[92] = U))
        : (U = t[92]);
    let Se = a.data.remove_image ? null : ge,
        W,
        G;
    t[93] === a
        ? ((W = t[94]), (G = t[95]))
        : ((W = (e) => {
              (a.setData(`image`, e), e && a.setData(`remove_image`, !1));
          }),
          (G = () => {
              (a.setData(`image`, null), a.setData(`remove_image`, !0));
          }),
          (t[93] = a),
          (t[94] = W),
          (t[95] = G));
    let K;
    t[96] !== a.data.image ||
    t[97] !== a.errors.image ||
    t[98] !== Se ||
    t[99] !== W ||
    t[100] !== G
        ? ((K = (0, i.jsx)(ae, {
              id: `campaign-image`,
              label: `Campaign Banner Image`,
              description: `PNG, JPG or WEBP · Fixed 1200×600 banner (2:1)`,
              maxSizeMB: 4,
              value: a.data.image,
              defaultValue: Se,
              onChange: W,
              onRemove: G,
              error: a.errors.image,
          })),
          (t[96] = a.data.image),
          (t[97] = a.errors.image),
          (t[98] = Se),
          (t[99] = W),
          (t[100] = G),
          (t[101] = K))
        : (K = t[101]);
    let q;
    t[102] !== a.data.zone_ids || t[103] !== be || t[104] !== s
        ? ((q =
              s.length > 0 &&
              (0, i.jsxs)(`div`, {
                  className: `space-y-2 rounded-md border p-3`,
                  children: [
                      (0, i.jsx)(fe, {
                          className: `text-xs tracking-wide text-muted-foreground uppercase`,
                          children: `Target Zones (none = all zones)`,
                      }),
                      (0, i.jsx)(`div`, {
                          className: `grid max-h-32 grid-cols-2 gap-2 overflow-y-auto`,
                          children: s.map((e) =>
                              (0, i.jsxs)(
                                  `label`,
                                  {
                                      className: `flex items-center gap-2 text-sm`,
                                      children: [
                                          (0, i.jsx)(de, {
                                              checked: a.data.zone_ids.includes(
                                                  e.id,
                                              ),
                                              onCheckedChange: (t) =>
                                                  be(e.id, t === !0),
                                          }),
                                          (0, i.jsx)(`span`, {
                                              className: `truncate`,
                                              children: e.name,
                                          }),
                                      ],
                                  },
                                  e.id,
                              ),
                          ),
                      }),
                  ],
              })),
          (t[102] = a.data.zone_ids),
          (t[103] = be),
          (t[104] = s),
          (t[105] = q))
        : (q = t[105]);
    let Ce = o === null ? `Creating...` : `Updating...`,
        J;
    t[106] === o
        ? (J = t[107])
        : ((J =
              o === null
                  ? (0, i.jsx)(n, { className: `h-4 w-4` })
                  : (0, i.jsx)(ee, { className: `h-4 w-4` })),
          (t[106] = o),
          (t[107] = J));
    let we = o === null ? `Create Campaign` : `Update Campaign`,
        Y;
    t[108] !== a.processing || t[109] !== Ce || t[110] !== J || t[111] !== we
        ? ((Y = (0, i.jsx)(ne, {
              type: `submit`,
              loading: a.processing,
              loadingText: Ce,
              icon: J,
              children: we,
          })),
          (t[108] = a.processing),
          (t[109] = Ce),
          (t[110] = J),
          (t[111] = we),
          (t[112] = Y))
        : (Y = t[112]);
    let X;
    t[113] !== o || t[114] !== l
        ? ((X =
              o !== null &&
              (0, i.jsx)(ne, {
                  type: `button`,
                  variant: `outline`,
                  icon: (0, i.jsx)(te, { className: `h-4 w-4` }),
                  onClick: l,
                  children: `Cancel`,
              })),
          (t[113] = o),
          (t[114] = l),
          (t[115] = X))
        : (X = t[115]);
    let Z;
    t[116] !== Y || t[117] !== X
        ? ((Z = (0, i.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [Y, X],
          })),
          (t[116] = Y),
          (t[117] = X),
          (t[118] = Z))
        : (Z = t[118]);
    let Q;
    t[119] !== ye ||
    t[120] !== y ||
    t[121] !== w ||
    t[122] !== j ||
    t[123] !== N ||
    t[124] !== R ||
    t[125] !== U ||
    t[126] !== K ||
    t[127] !== q ||
    t[128] !== Z
        ? ((Q = (0, i.jsx)(le, {
              children: (0, i.jsxs)(`form`, {
                  onSubmit: ye,
                  className: `space-y-4`,
                  children: [y, w, j, N, R, U, K, q, Z],
              }),
          })),
          (t[119] = ye),
          (t[120] = y),
          (t[121] = w),
          (t[122] = j),
          (t[123] = N),
          (t[124] = R),
          (t[125] = U),
          (t[126] = K),
          (t[127] = q),
          (t[128] = Z),
          (t[129] = Q))
        : (Q = t[129]);
    let $;
    return (
        t[130] !== Q || t[131] !== m
            ? (($ = (0, i.jsxs)(ue, {
                  className: `lg:col-span-5`,
                  children: [m, Q],
              })),
              (t[130] = Q),
              (t[131] = m),
              (t[132] = $))
            : ($ = t[132]),
        $
    );
}
function he(e) {
    return { value: String(e.id), label: `${e.code} — ${e.name}` };
}
export { a as CampaignFormPartial };
