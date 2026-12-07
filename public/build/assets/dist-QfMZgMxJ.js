import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { r as t, t as n } from './jsx-runtime-JNKNqq_b.js';
import { n as r, r as i, t as a } from './dist-B_suMnOA.js';
import { i as o, n as s } from './dist-DngB6fG_.js';
import { n as c, t as l } from './dist-CkUBc4RO.js';
import { t as u } from './dist-jcCtvYGh.js';
import {
    a as d,
    c as f,
    i as p,
    l as m,
    n as h,
    o as g,
    r as _,
    t as v,
    u as y,
} from './es2015-DMbxngrN.js';
import { t as b } from './dist-1DsgL3Si.js';
var x = e(t(), 1),
    S = n(),
    C = Object.defineProperty,
    w = (e, t) => C(e, `name`, { value: t, configurable: !0 }),
    T = `Dialog`,
    [E, D] = c(T),
    [O, k] = E(T),
    A = w((e) => {
        let {
                __scopeDialog: t,
                children: n,
                open: r,
                defaultOpen: i,
                onOpenChange: o,
                modal: s = !0,
            } = e,
            c = x.useRef(null),
            l = x.useRef(null),
            { nodes: d, registry: p } = f(),
            [m, h] = a({
                prop: r,
                defaultProp: i ?? !1,
                onChange: o,
                caller: T,
            }),
            [g, _] = x.useState(0),
            [v, y] = x.useState(0);
        return (0, S.jsx)(O, {
            scope: t,
            triggerRef: c,
            contentRef: l,
            contentId: u(),
            titleId: u(),
            descriptionId: u(),
            titlePresent: g > 0,
            descriptionPresent: v > 0,
            setTitleCount: _,
            setDescriptionCount: y,
            open: m,
            onOpenChange: h,
            onOpenToggle: x.useCallback(() => h((e) => !e), [h]),
            modal: s,
            branchNodes: d,
            branchRegistry: p,
            children: n,
        });
    }, `Dialog`),
    j = `DialogTrigger`,
    M = x.forwardRef(
        w(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                a = k(j, n),
                s = o(t, a.triggerRef);
            return (0, S.jsx)(b.button, {
                type: `button`,
                'aria-haspopup': `dialog`,
                'aria-expanded': a.open,
                'aria-controls': a.open ? a.contentId : void 0,
                'data-state': Z(a.open),
                ...r,
                ref: s,
                onClick: i(e.onClick, a.onOpenToggle),
            });
        }, `DialogTrigger`),
    ),
    N = `DialogPortal`,
    [P, F] = E(N, { forceMount: void 0 }),
    I = w((e) => {
        let { __scopeDialog: t, forceMount: n, children: i, container: a } = e,
            o = k(N, t);
        return (0, S.jsx)(P, {
            scope: t,
            forceMount: n,
            children: x.Children.map(i, (e) =>
                (0, S.jsx)(r, {
                    present: n || o.open,
                    children: (0, S.jsx)(p, {
                        asChild: !0,
                        container: a,
                        children: e,
                    }),
                }),
            ),
        });
    }, `DialogPortal`),
    L = `DialogOverlay`,
    R = x.forwardRef(
        w(function (e, t) {
            let n = F(L, e.__scopeDialog),
                { forceMount: i = n.forceMount, ...a } = e,
                o = k(L, e.__scopeDialog);
            return o.modal
                ? (0, S.jsx)(r, {
                      present: i || o.open,
                      children: (0, S.jsx)(B, { ...a, ref: t }),
                  })
                : null;
        }, `DialogOverlay`),
    ),
    z = s(`DialogOverlay.RemoveScroll`),
    B = x.forwardRef(
        w(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = k(L, n),
                a = y(),
                s = o(t, a);
            return (0, S.jsx)(h, {
                as: z,
                allowPinchZoom: !0,
                shards: x.useMemo(
                    () => [
                        i.contentRef,
                        ...i.branchNodes.map((e) => ({ current: e })),
                    ],
                    [i.contentRef, i.branchNodes],
                ),
                children: (0, S.jsx)(b.div, {
                    'data-state': Z(i.open),
                    ...r,
                    ref: s,
                    style: { pointerEvents: `auto`, ...r.style },
                }),
            });
        }, `DialogOverlayImpl`),
    ),
    V = `DialogContent`,
    H = x.forwardRef(
        w(function (e, t) {
            let n = F(V, e.__scopeDialog),
                { forceMount: i = n.forceMount, ...a } = e,
                o = k(V, e.__scopeDialog);
            return (0, S.jsx)(r, {
                present: i || o.open,
                children: o.modal
                    ? (0, S.jsx)(U, { ...a, ref: t })
                    : (0, S.jsx)(W, { ...a, ref: t }),
            });
        }, `DialogContent`),
    ),
    U = x.forwardRef(
        w(function (e, t) {
            let n = k(V, e.__scopeDialog),
                r = x.useRef(null),
                a = o(t, n.contentRef, r);
            return (
                x.useEffect(() => {
                    let e = r.current;
                    if (e) return v(e);
                }, []),
                (0, S.jsx)(G, {
                    ...e,
                    ref: a,
                    trapFocus: n.open,
                    disableOutsidePointerEvents: n.open,
                    onCloseAutoFocus: i(e.onCloseAutoFocus, (e) => {
                        (e.preventDefault(), n.triggerRef.current?.focus());
                    }),
                    onPointerDownOutside: i(e.onPointerDownOutside, (e) => {
                        let t = e.detail.originalEvent,
                            n = t.button === 0 && t.ctrlKey === !0;
                        (t.button === 2 || n) && e.preventDefault();
                    }),
                    onFocusOutside: i(e.onFocusOutside, (e) =>
                        e.preventDefault(),
                    ),
                })
            );
        }, `DialogContentModal`),
    ),
    W = x.forwardRef(
        w(function (e, t) {
            let n = k(V, e.__scopeDialog),
                r = x.useRef(!1),
                i = x.useRef(!1);
            return (0, S.jsx)(G, {
                ...e,
                ref: t,
                trapFocus: !1,
                disableOutsidePointerEvents: !1,
                onCloseAutoFocus: (t) => {
                    (e.onCloseAutoFocus?.(t),
                        t.defaultPrevented ||
                            (r.current || n.triggerRef.current?.focus(),
                            t.preventDefault()),
                        (r.current = !1),
                        (i.current = !1));
                },
                onInteractOutside: (t) => {
                    (e.onInteractOutside?.(t),
                        t.defaultPrevented ||
                            ((r.current = !0),
                            t.detail.originalEvent.type === `pointerdown` &&
                                (i.current = !0)));
                    let a = t.target;
                    (n.triggerRef.current?.contains(a) && t.preventDefault(),
                        t.detail.originalEvent.type === `focusin` &&
                            i.current &&
                            t.preventDefault());
                },
            });
        }, `DialogContentNonModal`),
    ),
    G = x.forwardRef(
        w(function (e, t) {
            let {
                    __scopeDialog: n,
                    trapFocus: r,
                    onOpenAutoFocus: i,
                    onCloseAutoFocus: a,
                    'aria-describedby': o,
                    children: s,
                    ...c
                } = e,
                l = k(V, n);
            return (
                _(),
                (0, S.jsx)(g, {
                    registry: l.branchRegistry,
                    children: (0, S.jsx)(d, {
                        asChild: !0,
                        loop: !0,
                        trapped: r,
                        branches: l.branchNodes,
                        onMountAutoFocus: i,
                        onUnmountAutoFocus: a,
                        children: (0, S.jsx)(m, {
                            role: `dialog`,
                            id: l.contentId,
                            'aria-labelledby': l.titlePresent
                                ? l.titleId
                                : void 0,
                            'aria-describedby': l.descriptionPresent
                                ? X(o, l.descriptionId)
                                : o,
                            'data-state': Z(l.open),
                            ...c,
                            ref: t,
                            deferPointerDownOutside: !0,
                            onDismiss: () => l.onOpenChange(!1),
                            children: s,
                        }),
                    }),
                })
            );
        }, `DialogContentImpl`),
    ),
    K = x.forwardRef(
        w(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = k(`DialogTitle`, n),
                { setTitleCount: a } = i;
            return (
                l(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]),
                (0, S.jsx)(b.h2, { id: i.titleId, ...r, ref: t })
            );
        }, `DialogTitle`),
    ),
    q = x.forwardRef(
        w(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = k(`DialogDescription`, n),
                { setDescriptionCount: a } = i;
            return (
                l(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]),
                (0, S.jsx)(b.p, { id: i.descriptionId, ...r, ref: t })
            );
        }, `DialogDescription`),
    ),
    J = `DialogClose`,
    Y = x.forwardRef(
        w(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                a = k(J, n);
            return (0, S.jsx)(b.button, {
                type: `button`,
                ...r,
                ref: t,
                onClick: i(e.onClick, () => a.onOpenChange(!1)),
            });
        }, `DialogClose`),
    );
function X(...e) {
    let t = new Set();
    for (let n of e)
        if (typeof n == `string`)
            for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
    return t.size > 0 ? Array.from(t).join(` `) : void 0;
}
w(X, `concatAriaDescribedby`);
function Z(e) {
    return e ? `open` : `closed`;
}
w(Z, `getState`);
export {
    R as a,
    M as c,
    q as i,
    D as l,
    Y as n,
    I as o,
    H as r,
    K as s,
    A as t,
};
