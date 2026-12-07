import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i } from './dist-CkUBc4RO.js';
import { i as a } from './dist-DngB6fG_.js';
import {
    a as o,
    c as s,
    i as c,
    l,
    n as u,
    o as d,
    r as f,
    s as p,
    t as m,
} from './dist-QfMZgMxJ.js';
import { r as h } from './dist-B_suMnOA.js';
import { n as g } from './button-CA1PmE-k.js';
import { t as _ } from './utils-eYyV2iIu.js';
var v = t(),
    y = e(n(), 1),
    b = r(),
    x = Object.defineProperty,
    S = (e, t) => x(e, `name`, { value: t, configurable: !0 }),
    [C, w] = i(`AlertDialog`, [l]),
    T = l(),
    E = S((e) => {
        let { __scopeAlertDialog: t, ...n } = e,
            r = T(t);
        return (0, b.jsx)(m, { ...r, ...n, modal: !0 });
    }, `AlertDialog`),
    D = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, ...r } = e,
                i = T(n);
            return (0, b.jsx)(s, { ...i, ...r, ref: t });
        }, `AlertDialogTrigger`),
    ),
    O = S((e) => {
        let { __scopeAlertDialog: t, ...n } = e,
            r = T(t);
        return (0, b.jsx)(d, { ...r, ...n });
    }, `AlertDialogPortal`),
    k = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, ...r } = e,
                i = T(n);
            return (0, b.jsx)(o, { ...i, ...r, ref: t });
        }, `AlertDialogOverlay`),
    ),
    [A, j] = C(`AlertDialogContent`),
    M = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, children: r, ...i } = e,
                o = T(n),
                s = y.useRef(null),
                c = a(t, s),
                l = y.useRef(null);
            return (0, b.jsx)(A, {
                scope: n,
                cancelRef: l,
                children: (0, b.jsx)(f, {
                    role: `alertdialog`,
                    ...o,
                    ...i,
                    ref: c,
                    onOpenAutoFocus: h(i.onOpenAutoFocus, (e) => {
                        (e.preventDefault(),
                            l.current?.focus({ preventScroll: !0 }));
                    }),
                    onPointerDownOutside: (e) => e.preventDefault(),
                    onInteractOutside: (e) => e.preventDefault(),
                    children: r,
                }),
            });
        }, `AlertDialogContent`),
    ),
    N = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, ...r } = e,
                i = T(n);
            return (0, b.jsx)(p, { ...i, ...r, ref: t });
        }, `AlertDialogTitle`),
    ),
    P = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, ...r } = e,
                i = T(n);
            return (0, b.jsx)(c, { ...i, ...r, ref: t });
        }, `AlertDialogDescription`),
    ),
    F = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, ...r } = e,
                i = T(n);
            return (0, b.jsx)(u, { ...i, ...r, ref: t });
        }, `AlertDialogAction`),
    ),
    I = `AlertDialogCancel`,
    L = y.forwardRef(
        S(function (e, t) {
            let { __scopeAlertDialog: n, ...r } = e,
                { cancelRef: i } = j(I, n),
                o = T(n),
                s = a(t, i);
            return (0, b.jsx)(u, { ...o, ...r, ref: s });
        }, `AlertDialogCancel`),
    );
function R(e) {
    let t = (0, v.c)(4),
        n;
    t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
    let r;
    return (
        t[2] === n
            ? (r = t[3])
            : ((r = (0, b.jsx)(E, { 'data-slot': `alert-dialog`, ...n })),
              (t[2] = n),
              (t[3] = r)),
        r
    );
}
function z(e) {
    let t = (0, v.c)(4),
        n;
    t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
    let r;
    return (
        t[2] === n
            ? (r = t[3])
            : ((r = (0, b.jsx)(D, {
                  'data-slot': `alert-dialog-trigger`,
                  ...n,
              })),
              (t[2] = n),
              (t[3] = r)),
        r
    );
}
function B(e) {
    let t = (0, v.c)(4),
        n;
    t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
    let r;
    return (
        t[2] === n
            ? (r = t[3])
            : ((r = (0, b.jsx)(O, {
                  'data-slot': `alert-dialog-portal`,
                  ...n,
              })),
              (t[2] = n),
              (t[3] = r)),
        r
    );
}
function V(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = _(
              `fixed inset-0 z-50 bg-black/80 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(k, {
                  'data-slot': `alert-dialog-overlay`,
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
function H(e) {
    let t = (0, v.c)(9),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, b.jsx)(V, {})), (t[3] = i))
        : (i = t[3]);
    let a;
    t[4] === n
        ? (a = t[5])
        : ((a = _(
              `fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg`,
              n,
          )),
          (t[4] = n),
          (t[5] = a));
    let o;
    return (
        t[6] !== r || t[7] !== a
            ? ((o = (0, b.jsxs)(B, {
                  children: [
                      i,
                      (0, b.jsx)(M, {
                          'data-slot': `alert-dialog-content`,
                          className: a,
                          ...r,
                      }),
                  ],
              })),
              (t[6] = r),
              (t[7] = a),
              (t[8] = o))
            : (o = t[8]),
        o
    );
}
function U(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = _(`flex flex-col gap-2 text-center sm:text-left`, n)),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(`div`, {
                  'data-slot': `alert-dialog-header`,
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
function W(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = _(`flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`, n)),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(`div`, {
                  'data-slot': `alert-dialog-footer`,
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
function G(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = _(`text-lg font-semibold`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(N, {
                  'data-slot': `alert-dialog-title`,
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
function K(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = _(`text-sm text-muted-foreground`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(P, {
                  'data-slot': `alert-dialog-description`,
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
function q(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n ? (i = t[4]) : ((i = _(g(), n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(F, { className: i, ...r })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function J(e) {
    let t = (0, v.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = _(g({ variant: `outline` }), n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, b.jsx)(L, { className: i, ...r })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
export {
    K as a,
    G as c,
    H as i,
    z as l,
    q as n,
    W as o,
    J as r,
    U as s,
    R as t,
};
