import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './createLucideIcon-i3ETMZdy.js';
import { t as a } from './trash-2-Dbo1Vy7k.js';
import { t as o } from './upload-CEf_trP0.js';
import { Mn as s, gn as c, hn as l, mn as u } from './app-vZQhOQgb.js';
import { t as d } from './input-error-CZqAxwrS.js';
import { t as f } from './dist-DngB6fG_.js';
import { t as p } from './dist-BogNzeK9.js';
import { t as ee } from './button-CA1PmE-k.js';
import { t as m } from './utils-eYyV2iIu.js';
import { t as te } from './label-DpFyToQa.js';
var ne = i(`ImagePlus`, [
        [`path`, { d: `M16 5h6`, key: `1vod17` }],
        [`path`, { d: `M19 2v6`, key: `4bpg5p` }],
        [
            `path`,
            {
                d: `M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5`,
                key: `1ue2ih`,
            },
        ],
        [
            `path`,
            { d: `m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`, key: `1xmnt7` },
        ],
        [`circle`, { cx: `9`, cy: `9`, r: `2`, key: `af1f0g` }],
    ]),
    h = e(n(), 1),
    g = t(),
    _ = r(),
    re = p(
        `group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-foreground transition-colors focus-within:ring-1 focus-within:ring-ring/50 has-[>a,>button]:hover:border-primary/40 has-[>a,>button]:hover:bg-secondary/60 data-[state=error]:border-destructive/30 data-[state=idle]:border-dashed`,
        {
            variants: {
                size: {
                    default: `gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2`,
                    sm: `gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5`,
                    xs: `gap-1.5 rounded-lg text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1`,
                },
                orientation: {
                    horizontal: `min-w-40 items-center`,
                    vertical: `w-24 flex-col has-data-[slot=attachment-content]:w-30`,
                },
            },
        },
    );
function ie(e) {
    let t = (0, g.c)(16),
        n,
        r,
        i,
        a,
        o;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
        : (({ className: n, state: i, size: a, orientation: o, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a),
          (t[5] = o));
    let s = i === void 0 ? `done` : i,
        c = a === void 0 ? `default` : a,
        l = o === void 0 ? `horizontal` : o,
        u;
    t[6] !== n || t[7] !== l || t[8] !== c
        ? ((u = m(re({ size: c, orientation: l }), n)),
          (t[6] = n),
          (t[7] = l),
          (t[8] = c),
          (t[9] = u))
        : (u = t[9]);
    let d;
    return (
        t[10] !== l || t[11] !== r || t[12] !== c || t[13] !== s || t[14] !== u
            ? ((d = (0, _.jsx)(`div`, {
                  'data-slot': `attachment`,
                  'data-state': s,
                  'data-size': c,
                  'data-orientation': l,
                  className: u,
                  ...r,
              })),
              (t[10] = l),
              (t[11] = r),
              (t[12] = c),
              (t[13] = s),
              (t[14] = u),
              (t[15] = d))
            : (d = t[15]),
        d
    );
}
var ae = p(
    `relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary text-secondary-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5`,
    {
        variants: {
            variant: {
                icon: ``,
                image: `opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover`,
            },
        },
        defaultVariants: { variant: `icon` },
    },
);
function oe(e) {
    let t = (0, g.c)(11),
        n,
        r,
        i;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]))
        : (({ className: n, variant: i, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i));
    let a = i === void 0 ? `icon` : i,
        o;
    t[4] !== n || t[5] !== a
        ? ((o = m(ae({ variant: a }), n)), (t[4] = n), (t[5] = a), (t[6] = o))
        : (o = t[6]);
    let s;
    return (
        t[7] !== r || t[8] !== o || t[9] !== a
            ? ((s = (0, _.jsx)(`div`, {
                  'data-slot': `attachment-media`,
                  'data-variant': a,
                  className: o,
                  ...r,
              })),
              (t[7] = r),
              (t[8] = o),
              (t[9] = a),
              (t[10] = s))
            : (s = t[10]),
        s
    );
}
function se(e) {
    let t = (0, g.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(
              `max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(`div`, {
                  'data-slot': `attachment-content`,
                  className: i,
                  ...r,
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function ce(e) {
    let t = (0, g.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(`block max-w-full min-w-0 truncate font-medium`, n)),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(`span`, {
                  'data-slot': `attachment-title`,
                  className: i,
                  ...r,
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function le(e) {
    let t = (0, g.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(
              `mt-0.5 block max-w-full min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive/80`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(`span`, {
                  'data-slot': `attachment-description`,
                  className: i,
                  ...r,
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function ue(e) {
    let t = (0, g.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(
              `relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(`div`, {
                  'data-slot': `attachment-actions`,
                  className: i,
                  ...r,
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function de(e) {
    let t = (0, g.c)(12),
        n,
        r,
        i,
        a;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
        : (({ className: n, variant: i, size: a, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a));
    let o = i === void 0 ? `ghost` : i,
        s = a === void 0 ? `icon` : a,
        c;
    t[5] === n ? (c = t[6]) : ((c = m(`size-6`, n)), (t[5] = n), (t[6] = c));
    let l;
    return (
        t[7] !== r || t[8] !== s || t[9] !== c || t[10] !== o
            ? ((l = (0, _.jsx)(ee, {
                  'data-slot': `attachment-action`,
                  variant: o,
                  size: s,
                  className: c,
                  ...r,
              })),
              (t[7] = r),
              (t[8] = s),
              (t[9] = c),
              (t[10] = o),
              (t[11] = l))
            : (l = t[11]),
        l
    );
}
function fe(e) {
    let t = (0, g.c)(12),
        n,
        r,
        i,
        a;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
        : (({ className: n, asChild: i, type: a, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a));
    let o = i !== void 0 && i,
        s = o ? f : `button`,
        c = o ? void 0 : (a ?? `button`),
        l;
    t[5] === n
        ? (l = t[6])
        : ((l = m(
              `absolute inset-0 z-10 rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50`,
              n,
          )),
          (t[5] = n),
          (t[6] = l));
    let u;
    return (
        t[7] !== s || t[8] !== r || t[9] !== c || t[10] !== l
            ? ((u = (0, _.jsx)(s, {
                  'data-slot': `attachment-trigger`,
                  type: c,
                  className: l,
                  ...r,
              })),
              (t[7] = s),
              (t[8] = r),
              (t[9] = c),
              (t[10] = l),
              (t[11] = u))
            : (u = t[11]),
        u
    );
}
function pe(e) {
    return e < 1024
        ? `${e} B`
        : e < 1048576
          ? `${(e / 1024).toFixed(1)} KB`
          : `${(e / 1048576).toFixed(1)} MB`;
}
function me(e) {
    let t = (0, g.c)(63),
        {
            id: n,
            name: r,
            variant: i,
            label: f,
            description: p,
            error: re,
            value: ae,
            defaultValue: me,
            onChange: v,
            onRemove: he,
            accept: ge,
            maxSizeMB: y,
            fallback: _e,
            disabled: ve,
            required: ye,
            containerClassName: be,
            labelClassName: xe,
            className: b,
        } = e,
        Se = i === void 0 ? `image` : i,
        x = p === void 0 ? `PNG, JPG or WEBP` : p,
        Ce = me === void 0 ? null : me,
        we = ge === void 0 ? `image/*` : ge,
        S = ve !== void 0 && ve,
        Te = ye !== void 0 && ye,
        Ee = (0, h.useId)(),
        C = n ?? r ?? Ee,
        w = (0, h.useRef)(null),
        [T, E] = (0, h.useState)(!1),
        [De, Oe] = (0, h.useState)(void 0),
        [ke, Ae] = (0, h.useState)(null),
        D = ae === void 0 ? Ce : ae,
        O,
        k;
    (t[0] === D
        ? ((O = t[1]), (k = t[2]))
        : ((O = () => {
              if (!(D instanceof File)) {
                  Ae(null);
                  return;
              }
              let e = URL.createObjectURL(D);
              return (
                  Ae(e),
                  () => {
                      URL.revokeObjectURL(e);
                  }
              );
          }),
          (k = [D]),
          (t[0] = D),
          (t[1] = O),
          (t[2] = k)),
        (0, h.useEffect)(O, k));
    let A =
            D instanceof File
                ? ke
                : typeof D == `string` && D.length > 0
                  ? D
                  : null,
        j;
    t[3] !== D || t[4] !== A
        ? ((j =
              D instanceof File
                  ? D.name
                  : A
                    ? (A.split(`/`).pop()?.split(`?`)[0] ?? `Uploaded image`)
                    : null),
          (t[3] = D),
          (t[4] = A),
          (t[5] = j))
        : (j = t[5]);
    let M = j,
        N;
    t[6] !== D || t[7] !== A
        ? ((N = D instanceof File ? pe(D.size) : A ? `Current image` : null),
          (t[6] = D),
          (t[7] = A),
          (t[8] = N))
        : (N = t[8]);
    let P = N,
        F = re ?? De,
        I;
    t[9] === S
        ? (I = t[10])
        : ((I = function () {
              S || w.current?.click();
          }),
          (t[9] = S),
          (t[10] = I));
    let L = I,
        R;
    t[11] !== y || t[12] !== v
        ? ((R = function (e) {
              e &&
                  (y && e.size > y * 1024 * 1024
                      ? Oe(`File must be smaller than ${y} MB.`)
                      : (Oe(void 0), v?.(e)));
          }),
          (t[11] = y),
          (t[12] = v),
          (t[13] = R))
        : (R = t[13]);
    let z = R,
        B;
    t[14] === z
        ? (B = t[15])
        : ((B = function (e) {
              let t = e.target.files?.[0] ?? null;
              z(t);
          }),
          (t[14] = z),
          (t[15] = B));
    let je = B,
        V;
    t[16] !== v || t[17] !== he
        ? ((V = function () {
              (Oe(void 0),
                  w.current && (w.current.value = ``),
                  v?.(null),
                  he?.());
          }),
          (t[16] = v),
          (t[17] = he),
          (t[18] = V))
        : (V = t[18]);
    let H = V,
        U;
    t[19] === S
        ? (U = t[20])
        : ((U = function (e) {
              (e.preventDefault(), S || E(!0));
          }),
          (t[19] = S),
          (t[20] = U));
    let W = U,
        G;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = function (e) {
              (e.preventDefault(), E(!1));
          }),
          (t[21] = G))
        : (G = t[21]);
    let Me = G,
        K;
    t[22] !== S || t[23] !== z
        ? ((K = function (e) {
              if ((e.preventDefault(), E(!1), S)) return;
              let t = e.dataTransfer.files?.[0] ?? null;
              z(t);
          }),
          (t[22] = S),
          (t[23] = z),
          (t[24] = K))
        : (K = t[24]);
    let q = K,
        J;
    t[25] === be
        ? (J = t[26])
        : ((J = m(`grid gap-2`, be)), (t[25] = be), (t[26] = J));
    let Y;
    t[27] !== C || t[28] !== f || t[29] !== xe
        ? ((Y =
              f != null &&
              (0, _.jsx)(te, { htmlFor: C, className: xe, children: f })),
          (t[27] = C),
          (t[28] = f),
          (t[29] = xe),
          (t[30] = Y))
        : (Y = t[30]);
    let Ne = Te && !A,
        X;
    t[31] !== we ||
    t[32] !== S ||
    t[33] !== je ||
    t[34] !== C ||
    t[35] !== r ||
    t[36] !== Ne
        ? ((X = (0, _.jsx)(`input`, {
              ref: w,
              id: C,
              name: r,
              type: `file`,
              accept: we,
              disabled: S,
              required: Ne,
              onChange: je,
              className: `sr-only`,
          })),
          (t[31] = we),
          (t[32] = S),
          (t[33] = je),
          (t[34] = C),
          (t[35] = r),
          (t[36] = Ne),
          (t[37] = X))
        : (X = t[37]);
    let Z;
    t[38] !== b ||
    t[39] !== x ||
    t[40] !== S ||
    t[41] !== F ||
    t[42] !== _e ||
    t[43] !== P ||
    t[44] !== M ||
    t[45] !== W ||
    t[46] !== q ||
    t[47] !== H ||
    t[48] !== T ||
    t[49] !== f ||
    t[50] !== y ||
    t[51] !== L ||
    t[52] !== A ||
    t[53] !== Se
        ? ((Z =
              Se === `avatar`
                  ? (0, _.jsxs)(ie, {
                        state: F ? `error` : A ? `done` : `idle`,
                        onDragOver: W,
                        onDragLeave: Me,
                        onDrop: q,
                        className: m(
                            `w-full items-center gap-3 rounded-[10px] p-3`,
                            T && `border-primary bg-primary/5`,
                            b,
                        ),
                        children: [
                            (0, _.jsxs)(u, {
                                className: `size-12 shrink-0 border border-border`,
                                children: [
                                    A &&
                                        (0, _.jsx)(c, {
                                            src: A,
                                            alt: M ?? `Avatar preview`,
                                            className: `object-cover`,
                                        }),
                                    (0, _.jsx)(l, {
                                        className: `bg-secondary text-primary`,
                                        children:
                                            _e ??
                                            (0, _.jsx)(s, {
                                                className: `size-5`,
                                            }),
                                    }),
                                ],
                            }),
                            (0, _.jsxs)(se, {
                                children: [
                                    (0, _.jsx)(ce, {
                                        children: M ?? `Upload avatar`,
                                    }),
                                    (0, _.jsx)(le, { children: P ?? x }),
                                ],
                            }),
                            (0, _.jsxs)(ue, {
                                className: `gap-1.5`,
                                children: [
                                    (0, _.jsxs)(ee, {
                                        type: `button`,
                                        variant: `outline`,
                                        size: `sm`,
                                        disabled: S,
                                        onClick: L,
                                        className: `border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50`,
                                        children: [
                                            (0, _.jsx)(o, {
                                                className: `size-3.5`,
                                            }),
                                            A ? `Change` : `Upload`,
                                        ],
                                    }),
                                    A &&
                                        (0, _.jsx)(de, {
                                            type: `button`,
                                            'aria-label': `Remove avatar`,
                                            disabled: S,
                                            onClick: H,
                                            className: `size-8 text-muted-foreground hover:text-destructive`,
                                            children: (0, _.jsx)(a, {
                                                className: `size-4`,
                                            }),
                                        }),
                                ],
                            }),
                        ],
                    })
                  : A
                    ? (0, _.jsxs)(ie, {
                          state: F ? `error` : `done`,
                          onDragOver: W,
                          onDragLeave: Me,
                          onDrop: q,
                          className: m(
                              `w-full items-center gap-3 rounded-[10px] border-primary/30 p-2.5`,
                              T && `border-primary bg-primary/5`,
                              b,
                          ),
                          children: [
                              (0, _.jsx)(oe, {
                                  variant: `image`,
                                  className: `size-12`,
                                  children: (0, _.jsx)(`img`, {
                                      src: A,
                                      alt: M ?? `Uploaded image`,
                                  }),
                              }),
                              (0, _.jsxs)(se, {
                                  children: [
                                      (0, _.jsx)(ce, {
                                          children: M ?? `Uploaded image`,
                                      }),
                                      (0, _.jsx)(le, { children: P ?? x }),
                                  ],
                              }),
                              (0, _.jsxs)(ue, {
                                  className: `gap-1`,
                                  children: [
                                      (0, _.jsx)(de, {
                                          type: `button`,
                                          'aria-label': `Replace image`,
                                          disabled: S,
                                          onClick: L,
                                          className: `size-8 text-primary hover:bg-primary/10 hover:text-primary`,
                                          children: (0, _.jsx)(o, {
                                              className: `size-4`,
                                          }),
                                      }),
                                      (0, _.jsx)(de, {
                                          type: `button`,
                                          'aria-label': `Remove image`,
                                          disabled: S,
                                          onClick: H,
                                          className: `size-8 text-muted-foreground hover:text-destructive`,
                                          children: (0, _.jsx)(a, {
                                              className: `size-4`,
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      })
                    : (0, _.jsxs)(ie, {
                          state: F ? `error` : `idle`,
                          onDragOver: W,
                          onDragLeave: Me,
                          onDrop: q,
                          className: m(
                              `w-full cursor-pointer items-center gap-3 rounded-[10px] p-4 hover:border-primary/50 hover:bg-secondary/50`,
                              T && `border-primary bg-primary/5`,
                              S && `cursor-not-allowed opacity-50`,
                              b,
                          ),
                          children: [
                              (0, _.jsx)(fe, {
                                  onClick: L,
                                  disabled: S,
                                  className: `focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50`,
                                  'aria-label':
                                      typeof f == `string`
                                          ? `Upload ${f}`
                                          : `Upload image`,
                              }),
                              (0, _.jsx)(oe, {
                                  variant: `icon`,
                                  className: `size-10 bg-secondary text-primary`,
                                  children: (0, _.jsx)(ne, {
                                      className: `size-4 text-primary`,
                                  }),
                              }),
                              (0, _.jsxs)(se, {
                                  children: [
                                      (0, _.jsx)(ce, {
                                          children: `Click or drag image to upload`,
                                      }),
                                      (0, _.jsxs)(le, {
                                          children: [
                                              x,
                                              y ? ` (max ${y} MB)` : ``,
                                          ],
                                      }),
                                  ],
                              }),
                          ],
                      })),
          (t[38] = b),
          (t[39] = x),
          (t[40] = S),
          (t[41] = F),
          (t[42] = _e),
          (t[43] = P),
          (t[44] = M),
          (t[45] = W),
          (t[46] = q),
          (t[47] = H),
          (t[48] = T),
          (t[49] = f),
          (t[50] = y),
          (t[51] = L),
          (t[52] = A),
          (t[53] = Se),
          (t[54] = Z))
        : (Z = t[54]);
    let Q;
    t[55] === F
        ? (Q = t[56])
        : ((Q = (0, _.jsx)(d, { message: F })), (t[55] = F), (t[56] = Q));
    let $;
    return (
        t[57] !== J || t[58] !== Y || t[59] !== X || t[60] !== Z || t[61] !== Q
            ? (($ = (0, _.jsxs)(`div`, {
                  className: J,
                  children: [Y, X, Z, Q],
              })),
              (t[57] = J),
              (t[58] = Y),
              (t[59] = X),
              (t[60] = Z),
              (t[61] = Q),
              (t[62] = $))
            : ($ = t[62]),
        $
    );
}
export { me as t };
