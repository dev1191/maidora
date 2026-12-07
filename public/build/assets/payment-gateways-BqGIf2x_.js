import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { o as n } from './dist-BbC2gxNI.js';
import { t as ee } from './circle-check-BEL7cBj_.js';
import { D as r, Un as i, u as a } from './app-vZQhOQgb.js';
import { t as o } from './key-round-DgSayY7p.js';
import { t as te } from './save-DbdcPGa9.js';
import { t as ne } from './app-button-DAWzg1RC.js';
import { t as re } from './app-input-ZmafDdP4.js';
import { t as ie } from './input-error-CZqAxwrS.js';
import { t as ae } from './password-input-p64QwUsC.js';
import { t as oe } from './checkbox-C203fnkL.js';
import { t as se } from './label-DpFyToQa.js';
import { i as s, n as c, r as l, t as u } from './tabs-JYgNGsfg.js';
var ce = e(),
    d = t(),
    le = {
        stripe: `/storage/gateways/stripe.png`,
        razorpay: `/storage/gateways/razorpay.svg`,
        paypal: `/storage/gateways/paypal.png`,
    };
function f(e) {
    let t = (0, ce.c)(106),
        { gateway: i } = e,
        s;
    if (t[0] !== i.credential_fields || t[1] !== i.credentials) {
        let e;
        (t[3] === i.credentials
            ? (e = t[4])
            : ((e = (e) => [e.key, i.credentials[e.key]?.value ?? ``]),
              (t[3] = i.credentials),
              (t[4] = e)),
            (s = Object.fromEntries(i.credential_fields.map(e))),
            (t[0] = i.credential_fields),
            (t[1] = i.credentials),
            (t[2] = s));
    } else s = t[2];
    let c = s,
        l;
    t[5] !== i.is_active ||
    t[6] !== i.is_test_mode ||
    t[7] !== i.sort_order ||
    t[8] !== c
        ? ((l = {
              is_active: i.is_active,
              is_test_mode: i.is_test_mode,
              sort_order: i.sort_order,
              credentials: c,
          }),
          (t[5] = i.is_active),
          (t[6] = i.is_test_mode),
          (t[7] = i.sort_order),
          (t[8] = c),
          (t[9] = l))
        : (l = t[9]);
    let {
            data: u,
            setData: f,
            put: p,
            processing: m,
            errors: h,
            recentlySuccessful: g,
        } = n(l),
        _;
    t[10] !== i.code || t[11] !== p
        ? ((_ = function (e) {
              (e.preventDefault(), p(r(i.code).url, { preserveScroll: !0 }));
          }),
          (t[10] = i.code),
          (t[11] = p),
          (t[12] = _))
        : (_ = t[12]);
    let v = _,
        y,
        b;
    if (t[13] !== i.credential_fields || t[14] !== i.credentials) {
        y = i.credential_fields.filter(ue);
        let e;
        (t[17] === i.credentials
            ? (e = t[18])
            : ((e = (e) => i.credentials[e.key]?.has_value),
              (t[17] = i.credentials),
              (t[18] = e)),
            (b = y.filter(e)),
            (t[13] = i.credential_fields),
            (t[14] = i.credentials),
            (t[15] = y),
            (t[16] = b));
    } else ((y = t[15]), (b = t[16]));
    let de = b.length,
        x;
    t[19] !== i.code || t[20] !== i.name
        ? ((x =
              le[i.code] &&
              (0, d.jsx)(`img`, {
                  src: le[i.code],
                  alt: i.name,
                  className: `h-6 w-auto rounded object-contain`,
              })),
          (t[19] = i.code),
          (t[20] = i.name),
          (t[21] = x))
        : (x = t[21]);
    let fe = u.is_active ? `default` : `secondary`,
        S = u.is_active ? `Active` : `Inactive`,
        C;
    t[22] !== fe || t[23] !== S
        ? ((C = (0, d.jsx)(a, { variant: fe, children: S })),
          (t[22] = fe),
          (t[23] = S),
          (t[24] = C))
        : (C = t[24]);
    let pe = u.is_test_mode ? `Test Mode` : `Live Mode`,
        w;
    t[25] === pe
        ? (w = t[26])
        : ((w = (0, d.jsx)(a, { variant: `outline`, children: pe })),
          (t[25] = pe),
          (t[26] = w));
    let T;
    t[27] !== w || t[28] !== x || t[29] !== C
        ? ((T = (0, d.jsxs)(`div`, {
              className: `flex flex-wrap items-center gap-2.5`,
              children: [x, C, w],
          })),
          (t[27] = w),
          (t[28] = x),
          (t[29] = C),
          (t[30] = T))
        : (T = t[30]);
    let E;
    t[31] === i.description
        ? (E = t[32])
        : ((E =
              i.description &&
              (0, d.jsx)(`p`, {
                  className: `text-sm text-muted-foreground`,
                  children: i.description,
              })),
          (t[31] = i.description),
          (t[32] = E));
    let D;
    t[33] !== T || t[34] !== E
        ? ((D = (0, d.jsxs)(`div`, {
              className: `space-y-1`,
              children: [T, E],
          })),
          (t[33] = T),
          (t[34] = E),
          (t[35] = D))
        : (D = t[35]);
    let O;
    t[36] !== de || t[37] !== y.length
        ? ((O =
              y.length > 0 &&
              (0, d.jsxs)(`div`, {
                  className: `flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums`,
                  children: [
                      (0, d.jsx)(o, { className: `size-3.5` }),
                      (0, d.jsxs)(`span`, {
                          children: [de, `/`, y.length, ` `, `secrets saved`],
                      }),
                  ],
              })),
          (t[36] = de),
          (t[37] = y.length),
          (t[38] = O))
        : (O = t[38]);
    let k;
    t[39] !== D || t[40] !== O
        ? ((k = (0, d.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4 p-5`,
              children: [D, O],
          })),
          (t[39] = D),
          (t[40] = O),
          (t[41] = k))
        : (k = t[41]);
    let A = `${i.code}_is_active`,
        j = `${i.code}_is_active`,
        M;
    t[42] === f
        ? (M = t[43])
        : ((M = (e) => f(`is_active`, e === !0)), (t[42] = f), (t[43] = M));
    let N;
    t[44] !== u.is_active || t[45] !== j || t[46] !== M
        ? ((N = (0, d.jsx)(oe, {
              id: j,
              checked: u.is_active,
              onCheckedChange: M,
          })),
          (t[44] = u.is_active),
          (t[45] = j),
          (t[46] = M),
          (t[47] = N))
        : (N = t[47]);
    let P;
    t[48] === i.name
        ? (P = t[49])
        : ((P = (0, d.jsxs)(`span`, {
              className: `text-sm font-medium`,
              children: [`Enable `, i.name],
          })),
          (t[48] = i.name),
          (t[49] = P));
    let F;
    t[50] !== A || t[51] !== N || t[52] !== P
        ? ((F = (0, d.jsxs)(`label`, {
              htmlFor: A,
              className: `flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 transition-colors duration-150 hover:bg-secondary/40`,
              children: [N, P],
          })),
          (t[50] = A),
          (t[51] = N),
          (t[52] = P),
          (t[53] = F))
        : (F = t[53]);
    let I = `${i.code}_is_test_mode`,
        L = `${i.code}_is_test_mode`,
        R;
    t[54] === f
        ? (R = t[55])
        : ((R = (e) => f(`is_test_mode`, e === !0)), (t[54] = f), (t[55] = R));
    let z;
    t[56] !== u.is_test_mode || t[57] !== L || t[58] !== R
        ? ((z = (0, d.jsx)(oe, {
              id: L,
              checked: u.is_test_mode,
              onCheckedChange: R,
          })),
          (t[56] = u.is_test_mode),
          (t[57] = L),
          (t[58] = R),
          (t[59] = z))
        : (z = t[59]);
    let B;
    t[60] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, d.jsx)(`span`, {
              className: `text-sm font-medium`,
              children: `Test / Sandbox Mode`,
          })),
          (t[60] = B))
        : (B = t[60]);
    let V;
    t[61] !== I || t[62] !== z
        ? ((V = (0, d.jsxs)(`label`, {
              htmlFor: I,
              className: `flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 transition-colors duration-150 hover:bg-secondary/40`,
              children: [z, B],
          })),
          (t[61] = I),
          (t[62] = z),
          (t[63] = V))
        : (V = t[63]);
    let H = `${i.code}_sort_order`,
        U;
    t[64] === f
        ? (U = t[65])
        : ((U = (e) => f(`sort_order`, Number(e.target.value))),
          (t[64] = f),
          (t[65] = U));
    let W;
    t[66] !== u.sort_order ||
    t[67] !== h.sort_order ||
    t[68] !== H ||
    t[69] !== U
        ? ((W = (0, d.jsx)(re, {
              id: H,
              type: `number`,
              label: `Sort Order`,
              min: 0,
              max: 100,
              value: u.sort_order,
              onChange: U,
              error: h.sort_order,
          })),
          (t[66] = u.sort_order),
          (t[67] = h.sort_order),
          (t[68] = H),
          (t[69] = U),
          (t[70] = W))
        : (W = t[70]);
    let G;
    t[71] !== F || t[72] !== V || t[73] !== W
        ? ((G = (0, d.jsxs)(`div`, {
              className: `grid gap-4 p-5 sm:grid-cols-3`,
              children: [F, V, W],
          })),
          (t[71] = F),
          (t[72] = V),
          (t[73] = W),
          (t[74] = G))
        : (G = t[74]);
    let K;
    t[75] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, d.jsxs)(`div`, {
              children: [
                  (0, d.jsx)(`h3`, {
                      className: `text-sm font-semibold text-foreground`,
                      children: `API Credentials`,
                  }),
                  (0, d.jsx)(`p`, {
                      className: `text-xs text-muted-foreground`,
                      children: `Keys are encrypted at rest. Leave secret fields blank to keep existing saved values.`,
                  }),
              ],
          })),
          (t[75] = K))
        : (K = t[75]);
    let q;
    if (
        t[76] !== u.credentials ||
        t[77] !== h ||
        t[78] !== i.code ||
        t[79] !== i.credential_fields ||
        t[80] !== i.credentials ||
        t[81] !== f
    ) {
        let e;
        (t[83] !== u.credentials ||
        t[84] !== h ||
        t[85] !== i.code ||
        t[86] !== i.credentials ||
        t[87] !== f
            ? ((e = (e) => {
                  let t = i.credentials[e.key],
                      n = `${i.code}_${e.key}`,
                      r = `credentials.${e.key}`;
                  return e.secret
                      ? (0, d.jsxs)(
                            `div`,
                            {
                                className: `grid gap-2`,
                                children: [
                                    (0, d.jsxs)(`div`, {
                                        className: `flex items-center justify-between gap-2`,
                                        children: [
                                            (0, d.jsx)(se, {
                                                htmlFor: n,
                                                children: e.label,
                                            }),
                                            t?.has_value
                                                ? (0, d.jsxs)(`span`, {
                                                      className: `inline-flex items-center gap-1 text-xs text-muted-foreground`,
                                                      children: [
                                                          (0, d.jsx)(ee, {
                                                              className: `size-3 text-primary`,
                                                          }),
                                                          (0, d.jsx)(`span`, {
                                                              children:
                                                                  t.masked,
                                                          }),
                                                      ],
                                                  })
                                                : (0, d.jsx)(`span`, {
                                                      className: `text-xs text-muted-foreground`,
                                                      children: `Not set`,
                                                  }),
                                        ],
                                    }),
                                    (0, d.jsx)(ae, {
                                        id: n,
                                        className: `h-11 rounded-[10px]`,
                                        value: u.credentials[e.key] ?? ``,
                                        placeholder: t?.has_value
                                            ? `Leave blank to keep existing secret`
                                            : e.placeholder,
                                        onChange: (t) =>
                                            f(`credentials`, {
                                                ...u.credentials,
                                                [e.key]: t.target.value,
                                            }),
                                    }),
                                    (0, d.jsx)(ie, { message: h[r] }),
                                ],
                            },
                            e.key,
                        )
                      : (0, d.jsx)(
                            re,
                            {
                                id: n,
                                label: e.label,
                                value: u.credentials[e.key] ?? ``,
                                placeholder: t?.masked ?? e.placeholder,
                                onChange: (t) =>
                                    f(`credentials`, {
                                        ...u.credentials,
                                        [e.key]: t.target.value,
                                    }),
                                error: h[r],
                            },
                            e.key,
                        );
              }),
              (t[83] = u.credentials),
              (t[84] = h),
              (t[85] = i.code),
              (t[86] = i.credentials),
              (t[87] = f),
              (t[88] = e))
            : (e = t[88]),
            (q = i.credential_fields.map(e)),
            (t[76] = u.credentials),
            (t[77] = h),
            (t[78] = i.code),
            (t[79] = i.credential_fields),
            (t[80] = i.credentials),
            (t[81] = f),
            (t[82] = q));
    } else q = t[82];
    let J;
    t[89] === q
        ? (J = t[90])
        : ((J = (0, d.jsxs)(`div`, {
              className: `space-y-4 p-5`,
              children: [
                  K,
                  (0, d.jsx)(`div`, {
                      className: `grid gap-4 sm:grid-cols-2`,
                      children: q,
                  }),
              ],
          })),
          (t[89] = q),
          (t[90] = J));
    let Y;
    t[91] === g
        ? (Y = t[92])
        : ((Y =
              g &&
              (0, d.jsx)(`span`, {
                  className: `text-xs font-medium text-muted-foreground`,
                  children: `Saved`,
              })),
          (t[91] = g),
          (t[92] = Y));
    let X;
    t[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, d.jsx)(te, {})), (t[93] = X))
        : (X = t[93]);
    let Z;
    t[94] !== i.name || t[95] !== m
        ? ((Z = (0, d.jsxs)(ne, {
              type: `submit`,
              loading: m,
              icon: X,
              children: [`Save `, i.name],
          })),
          (t[94] = i.name),
          (t[95] = m),
          (t[96] = Z))
        : (Z = t[96]);
    let Q;
    t[97] !== Y || t[98] !== Z
        ? ((Q = (0, d.jsxs)(`div`, {
              className: `flex items-center justify-end gap-3 px-5 py-4`,
              children: [Y, Z],
          })),
          (t[97] = Y),
          (t[98] = Z),
          (t[99] = Q))
        : (Q = t[99]);
    let $;
    return (
        t[100] !== v ||
        t[101] !== k ||
        t[102] !== G ||
        t[103] !== J ||
        t[104] !== Q
            ? (($ = (0, d.jsxs)(`form`, {
                  onSubmit: v,
                  className: `divide-y divide-border rounded-xl border border-border bg-card`,
                  children: [k, G, J, Q],
              })),
              (t[100] = v),
              (t[101] = k),
              (t[102] = G),
              (t[103] = J),
              (t[104] = Q),
              (t[105] = $))
            : ($ = t[105]),
        $
    );
}
function ue(e) {
    return e.secret;
}
function p(e) {
    let t = (0, ce.c)(11),
        { gateways: n } = e;
    if (n.length === 0) {
        let e;
        return (
            t[0] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, d.jsx)(`div`, {
                      className: `rounded-xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground`,
                      children: `No payment gateways configured yet.`,
                  })),
                  (t[0] = e))
                : (e = t[0]),
            e
        );
    }
    let ee = n[0].code,
        r;
    t[1] === n ? (r = t[2]) : ((r = n.map(h)), (t[1] = n), (t[2] = r));
    let i;
    t[3] === r
        ? (i = t[4])
        : ((i = (0, d.jsx)(l, {
              className: `h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0`,
              children: r,
          })),
          (t[3] = r),
          (t[4] = i));
    let a;
    t[5] === n ? (a = t[6]) : ((a = n.map(m)), (t[5] = n), (t[6] = a));
    let o;
    return (
        t[7] !== n[0].code || t[8] !== i || t[9] !== a
            ? ((o = (0, d.jsxs)(u, {
                  defaultValue: ee,
                  className: `gap-4`,
                  children: [i, a],
              })),
              (t[7] = n[0].code),
              (t[8] = i),
              (t[9] = a),
              (t[10] = o))
            : (o = t[10]),
        o
    );
}
function m(e) {
    return (0, d.jsx)(
        c,
        { value: e.code, children: (0, d.jsx)(f, { gateway: e }) },
        e.id,
    );
}
function h(e) {
    return (0, d.jsxs)(
        s,
        {
            value: e.code,
            className: `h-auto flex-1 justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left text-muted-foreground transition-colors duration-150 hover:bg-secondary/40 hover:text-foreground active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-primary/50 data-[state=active]:bg-secondary data-[state=active]:text-foreground data-[state=active]:shadow-none sm:min-w-52`,
            children: [
                (0, d.jsxs)(`span`, {
                    className: `flex items-center gap-3`,
                    children: [
                        (0, d.jsx)(i, { className: `size-4 shrink-0` }),
                        (0, d.jsxs)(`span`, {
                            children: [
                                (0, d.jsx)(`span`, {
                                    className: `block text-sm font-semibold text-foreground`,
                                    children: e.name,
                                }),
                                (0, d.jsx)(`span`, {
                                    className: `block text-xs font-normal text-muted-foreground`,
                                    children: e.is_test_mode
                                        ? `Test mode`
                                        : `Live mode`,
                                }),
                            ],
                        }),
                    ],
                }),
                (0, d.jsx)(a, {
                    variant: e.is_active ? `default` : `secondary`,
                    children: e.is_active ? `Active` : `Inactive`,
                }),
            ],
        },
        e.id,
    );
}
export { p as PaymentGatewaysTab };
