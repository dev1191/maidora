import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { o as ee } from './dist-BbC2gxNI.js';
import { t as te } from './app-button-DAWzg1RC.js';
import { t as ne } from './app-drawer-CddNoVCO.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as re } from './app-select-DOtIdnTK.js';
import { S as ie, b as ae } from './app-vZQhOQgb.js';
var oe = e(),
    r = t(),
    i = { email: `Email`, push: `Push`, sms: `SMS`, in_app: `In-App` };
function a(e) {
    let t = (0, oe.c)(107),
        { editing: a, channels: o, onCancel: s, onSuccess: c } = e,
        l = a?.key ?? ``,
        u = a?.name ?? ``,
        d = a?.channel ?? `email`,
        le = a?.subject ?? ``,
        ue = a?.body ?? ``,
        f;
    t[0] === a
        ? (f = t[1])
        : ((f = a ? a.variables.join(`, `) : ``), (t[0] = a), (t[1] = f));
    let de = a?.is_active ?? !0,
        p;
    t[2] !== l ||
    t[3] !== u ||
    t[4] !== d ||
    t[5] !== le ||
    t[6] !== ue ||
    t[7] !== f ||
    t[8] !== de
        ? ((p = {
              key: l,
              name: u,
              channel: d,
              subject: le,
              body: ue,
              variables_text: f,
              is_active: de,
          }),
          (t[2] = l),
          (t[3] = u),
          (t[4] = d),
          (t[5] = le),
          (t[6] = ue),
          (t[7] = f),
          (t[8] = de),
          (t[9] = p))
        : (p = t[9]);
    let m = ee(p),
        h;
    t[10] !== a || t[11] !== m || t[12] !== c
        ? ((h = function (e) {
              e.preventDefault();
              let t = m.data.variables_text.split(`,`).map(ce).filter(Boolean);
              (m.transform(() => ({
                  key: m.data.key,
                  name: m.data.name,
                  channel: m.data.channel,
                  subject: m.data.subject || null,
                  body: m.data.body,
                  variables: t,
                  is_active: m.data.is_active,
              })),
                  a
                      ? m.put(ie.url(a.id), {
                            preserveScroll: !0,
                            onSuccess: () => {
                                c();
                            },
                        })
                      : m.post(ae.url(), {
                            preserveScroll: !0,
                            onSuccess: () => {
                                (m.reset(), c());
                            },
                        }));
          }),
          (t[10] = a),
          (t[11] = m),
          (t[12] = c),
          (t[13] = h))
        : (h = t[13]);
    let g = h,
        _;
    t[14] === s
        ? (_ = t[15])
        : ((_ = (e) => {
              e || s();
          }),
          (t[14] = s),
          (t[15] = _));
    let v = a ? `Edit ${a.name}` : `Create Message Template`,
        y = i[m.data.channel] ?? m.data.channel,
        b;
    t[16] === y
        ? (b = t[17])
        : ((b = (0, r.jsxs)(`p`, {
              className: `mb-1 text-xs font-medium text-muted-foreground`,
              children: [`Message Preview (`, y, `)`],
          })),
          (t[16] = y),
          (t[17] = b));
    let x;
    t[18] === m.data.subject
        ? (x = t[19])
        : ((x =
              m.data.subject &&
              (0, r.jsx)(`p`, {
                  className: `font-semibold`,
                  children: m.data.subject,
              })),
          (t[18] = m.data.subject),
          (t[19] = x));
    let S = m.data.body || `Enter a message body to preview...`,
        C;
    t[20] === S
        ? (C = t[21])
        : ((C = (0, r.jsx)(`p`, {
              className: `whitespace-pre-wrap text-muted-foreground`,
              children: S,
          })),
          (t[20] = S),
          (t[21] = C));
    let w;
    t[22] !== b || t[23] !== x || t[24] !== C
        ? ((w = (0, r.jsxs)(`div`, {
              className: `rounded-lg border bg-muted/40 p-3 text-sm`,
              children: [b, x, C],
          })),
          (t[22] = b),
          (t[23] = x),
          (t[24] = C),
          (t[25] = w))
        : (w = t[25]);
    let T = a ? `Edit Template: ${a.key}` : `Create Notification Template`,
        E;
    t[26] === T
        ? (E = t[27])
        : ((E = (0, r.jsx)(`h2`, {
              className: `text-base font-semibold text-neutral-900 dark:text-neutral-100`,
              children: T,
          })),
          (t[26] = T),
          (t[27] = E));
    let D;
    t[28] === s
        ? (D = t[29])
        : ((D = (0, r.jsx)(`button`, {
              type: `button`,
              onClick: s,
              className: `text-sm text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200`,
              children: `Cancel`,
          })),
          (t[28] = s),
          (t[29] = D));
    let O;
    t[30] !== E || t[31] !== D
        ? ((O = (0, r.jsxs)(`div`, {
              className: `flex items-center justify-between`,
              children: [E, D],
          })),
          (t[30] = E),
          (t[31] = D),
          (t[32] = O))
        : (O = t[32]);
    let k;
    t[33] === m
        ? (k = t[34])
        : ((k = (e) => m.setData(`key`, e.target.value)),
          (t[33] = m),
          (t[34] = k));
    let A;
    t[35] !== m.data.key || t[36] !== m.errors.key || t[37] !== k
        ? ((A = (0, r.jsx)(n, {
              label: `Template Key`,
              placeholder: `e.g. booking.confirmed`,
              value: m.data.key,
              onChange: k,
              error: m.errors.key,
              required: !0,
          })),
          (t[35] = m.data.key),
          (t[36] = m.errors.key),
          (t[37] = k),
          (t[38] = A))
        : (A = t[38]);
    let j;
    t[39] === m
        ? (j = t[40])
        : ((j = (e) => m.setData(`name`, e.target.value)),
          (t[39] = m),
          (t[40] = j));
    let M;
    t[41] !== m.data.name || t[42] !== m.errors.name || t[43] !== j
        ? ((M = (0, r.jsx)(n, {
              label: `Name`,
              placeholder: `Booking Confirmed`,
              value: m.data.name,
              onChange: j,
              error: m.errors.name,
              required: !0,
          })),
          (t[41] = m.data.name),
          (t[42] = m.errors.name),
          (t[43] = j),
          (t[44] = M))
        : (M = t[44]);
    let fe = m.data.channel,
        N;
    t[45] === m
        ? (N = t[46])
        : ((N = (e) => m.setData(`channel`, e)), (t[45] = m), (t[46] = N));
    let pe = m.errors.channel,
        P;
    t[47] === o ? (P = t[48]) : ((P = o.map(se)), (t[47] = o), (t[48] = P));
    let F;
    t[49] !== m.data.channel ||
    t[50] !== m.errors.channel ||
    t[51] !== N ||
    t[52] !== P
        ? ((F = (0, r.jsx)(re, {
              label: `Channel`,
              value: fe,
              onValueChange: N,
              error: pe,
              children: P,
          })),
          (t[49] = m.data.channel),
          (t[50] = m.errors.channel),
          (t[51] = N),
          (t[52] = P),
          (t[53] = F))
        : (F = t[53]);
    let I;
    t[54] !== A || t[55] !== M || t[56] !== F
        ? ((I = (0, r.jsxs)(`div`, {
              className: `grid gap-4 md:grid-cols-3`,
              children: [A, M, F],
          })),
          (t[54] = A),
          (t[55] = M),
          (t[56] = F),
          (t[57] = I))
        : (I = t[57]);
    let L;
    t[58] === m
        ? (L = t[59])
        : ((L = (e) => m.setData(`subject`, e.target.value)),
          (t[58] = m),
          (t[59] = L));
    let R;
    t[60] !== m.data.subject || t[61] !== m.errors.subject || t[62] !== L
        ? ((R = (0, r.jsx)(n, {
              label: `Subject (optional for SMS / Push)`,
              placeholder: `Booking #{{booking_number}} confirmed`,
              value: m.data.subject,
              onChange: L,
              error: m.errors.subject,
          })),
          (t[60] = m.data.subject),
          (t[61] = m.errors.subject),
          (t[62] = L),
          (t[63] = R))
        : (R = t[63]);
    let z;
    t[64] === m
        ? (z = t[65])
        : ((z = (e) => m.setData(`variables_text`, e.target.value)),
          (t[64] = m),
          (t[65] = z));
    let B = m.errors,
        V;
    t[66] !== m.data.variables_text || t[67] !== z || t[68] !== B.variables
        ? ((V = (0, r.jsx)(n, {
              label: `Variables (comma-separated)`,
              placeholder: `customer_name, booking_number, service_name`,
              value: m.data.variables_text,
              onChange: z,
              error: B.variables,
          })),
          (t[66] = m.data.variables_text),
          (t[67] = z),
          (t[68] = B.variables),
          (t[69] = V))
        : (V = t[69]);
    let H;
    t[70] !== R || t[71] !== V
        ? ((H = (0, r.jsxs)(`div`, {
              className: `grid gap-4 md:grid-cols-2`,
              children: [R, V],
          })),
          (t[70] = R),
          (t[71] = V),
          (t[72] = H))
        : (H = t[72]);
    let U;
    t[73] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, r.jsx)(`label`, {
              className: `mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300`,
              children: `Body`,
          })),
          (t[73] = U))
        : (U = t[73]);
    let W;
    t[74] === m
        ? (W = t[75])
        : ((W = (e) => m.setData(`body`, e.target.value)),
          (t[74] = m),
          (t[75] = W));
    let G;
    t[76] !== m.data.body || t[77] !== W
        ? ((G = (0, r.jsx)(`textarea`, {
              rows: 5,
              value: m.data.body,
              onChange: W,
              className: `w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-brand-500 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100`,
              placeholder: `Hi {{customer_name}}, ...`,
              required: !0,
          })),
          (t[76] = m.data.body),
          (t[77] = W),
          (t[78] = G))
        : (G = t[78]);
    let K;
    t[79] === m.errors.body
        ? (K = t[80])
        : ((K =
              m.errors.body &&
              (0, r.jsx)(`p`, {
                  className: `mt-1 text-xs text-red-600`,
                  children: m.errors.body,
              })),
          (t[79] = m.errors.body),
          (t[80] = K));
    let q;
    t[81] !== G || t[82] !== K
        ? ((q = (0, r.jsxs)(`div`, { children: [U, G, K] })),
          (t[81] = G),
          (t[82] = K),
          (t[83] = q))
        : (q = t[83]);
    let J;
    t[84] === m
        ? (J = t[85])
        : ((J = (e) => m.setData(`is_active`, e.target.checked)),
          (t[84] = m),
          (t[85] = J));
    let Y;
    t[86] !== m.data.is_active || t[87] !== J
        ? ((Y = (0, r.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300`,
              children: [
                  (0, r.jsx)(`input`, {
                      type: `checkbox`,
                      checked: m.data.is_active,
                      onChange: J,
                      className: `h-4 w-4 rounded border-neutral-300 text-brand-600`,
                  }),
                  `Active`,
              ],
          })),
          (t[86] = m.data.is_active),
          (t[87] = J),
          (t[88] = Y))
        : (Y = t[88]);
    let me = a ? `Update Template` : `Create Template`,
        X;
    t[89] !== m.processing || t[90] !== me
        ? ((X = (0, r.jsx)(te, {
              type: `submit`,
              disabled: m.processing,
              children: me,
          })),
          (t[89] = m.processing),
          (t[90] = me),
          (t[91] = X))
        : (X = t[91]);
    let Z;
    t[92] !== Y || t[93] !== X
        ? ((Z = (0, r.jsxs)(`div`, {
              className: `flex items-center justify-between pt-2`,
              children: [Y, X],
          })),
          (t[92] = Y),
          (t[93] = X),
          (t[94] = Z))
        : (Z = t[94]);
    let Q;
    t[95] !== g ||
    t[96] !== w ||
    t[97] !== O ||
    t[98] !== I ||
    t[99] !== H ||
    t[100] !== q ||
    t[101] !== Z
        ? ((Q = (0, r.jsxs)(`form`, {
              onSubmit: g,
              className: `space-y-4`,
              children: [w, O, I, H, q, Z],
          })),
          (t[95] = g),
          (t[96] = w),
          (t[97] = O),
          (t[98] = I),
          (t[99] = H),
          (t[100] = q),
          (t[101] = Z),
          (t[102] = Q))
        : (Q = t[102]);
    let $;
    return (
        t[103] !== _ || t[104] !== v || t[105] !== Q
            ? (($ = (0, r.jsx)(ne, {
                  open: !0,
                  onOpenChange: _,
                  title: v,
                  description: `Configure template content and preview how it will appear.`,
                  className: `sm:!max-w-2xl`,
                  children: Q,
              })),
              (t[103] = _),
              (t[104] = v),
              (t[105] = Q),
              (t[106] = $))
            : ($ = t[106]),
        $
    );
}
function se(e) {
    return (0, r.jsx)(`option`, { value: e, children: i[e] ?? e }, e);
}
function ce(e) {
    return e.trim();
}
export { i as CHANNEL_LABELS, a as TemplateForm };
