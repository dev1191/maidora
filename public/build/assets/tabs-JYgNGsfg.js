import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i, r as a, t as o } from './dist-B_suMnOA.js';
import { n as s } from './dist-CkUBc4RO.js';
import { Dn as c, En as l, On as u } from './app-vZQhOQgb.js';
import { t as d } from './dist-1DsgL3Si.js';
import { t as f } from './dist-QVKgbGYR.js';
import { t as p } from './dist-jcCtvYGh.js';
import { t as m } from './utils-eYyV2iIu.js';
var h = t(),
    g = e(n(), 1),
    _ = r(),
    v = Object.defineProperty,
    y = (e, t) => v(e, `name`, { value: t, configurable: !0 }),
    b = { Automatic: `automatic`, Manual: `manual` },
    x = `Tabs`,
    [S, C] = s(x, [u]),
    w = u(),
    [T, E] = S(x),
    D = g.forwardRef(
        y(function (e, t) {
            let {
                    __scopeTabs: n,
                    value: r,
                    onValueChange: i,
                    defaultValue: a,
                    orientation: s = `horizontal`,
                    dir: c,
                    activationMode: l = b.Automatic,
                    ...u
                } = e,
                m = f(c),
                [h, g] = o({
                    prop: r,
                    onChange: i,
                    defaultProp: a ?? ``,
                    caller: x,
                });
            return (0, _.jsx)(T, {
                scope: n,
                baseId: p(),
                value: h,
                onValueChange: g,
                orientation: s,
                dir: m,
                activationMode: l,
                children: (0, _.jsx)(d.div, {
                    dir: m,
                    'data-orientation': s,
                    ...u,
                    ref: t,
                }),
            });
        }, `Tabs`),
    ),
    O = `TabsList`,
    k = g.forwardRef(
        y(function (e, t) {
            let { __scopeTabs: n, loop: r = !0, ...i } = e,
                a = E(O, n),
                o = w(n);
            return (0, _.jsx)(l, {
                asChild: !0,
                ...o,
                orientation: a.orientation,
                dir: a.dir,
                loop: r,
                children: (0, _.jsx)(d.div, {
                    role: `tablist`,
                    'aria-orientation': a.orientation,
                    ...i,
                    ref: t,
                }),
            });
        }, `TabsList`),
    ),
    A = `TabsTrigger`,
    j = g.forwardRef(
        y(function (e, t) {
            let { __scopeTabs: n, value: r, disabled: i = !1, ...o } = e,
                s = E(A, n),
                l = w(n),
                u = P(s.baseId, r),
                f = F(s.baseId, r),
                p = r === s.value;
            return (0, _.jsx)(c, {
                asChild: !0,
                ...l,
                focusable: !i,
                active: p,
                children: (0, _.jsx)(d.button, {
                    type: `button`,
                    role: `tab`,
                    'aria-selected': p,
                    'aria-controls': f,
                    'data-state': p ? `active` : `inactive`,
                    'data-disabled': i ? `` : void 0,
                    disabled: i,
                    id: u,
                    ...o,
                    ref: t,
                    onMouseDown: a(e.onMouseDown, (e) => {
                        !i && e.button === 0 && e.ctrlKey === !1
                            ? (e.currentTarget.focus(), s.onValueChange(r))
                            : e.preventDefault();
                    }),
                    onKeyDown: a(e.onKeyDown, (e) => {
                        i ||
                            e.target !== e.currentTarget ||
                            ([` `, `Enter`].includes(e.key) &&
                                s.onValueChange(r));
                    }),
                    onFocus: a(e.onFocus, () => {
                        let e = s.activationMode !== b.Manual;
                        !p && !i && e && s.onValueChange(r);
                    }),
                }),
            });
        }, `TabsTrigger`),
    ),
    M = `TabsContent`,
    N = g.forwardRef(
        y(function (e, t) {
            let {
                    __scopeTabs: n,
                    value: r,
                    forceMount: a,
                    children: o,
                    ...s
                } = e,
                c = E(M, n),
                l = P(c.baseId, r),
                u = F(c.baseId, r),
                f = r === c.value,
                p = g.useRef(f);
            return (
                g.useEffect(() => {
                    let e = requestAnimationFrame(() => (p.current = !1));
                    return () => cancelAnimationFrame(e);
                }, []),
                (0, _.jsx)(i, {
                    present: a || f,
                    children: ({ present: n }) =>
                        (0, _.jsx)(d.div, {
                            'data-state': f ? `active` : `inactive`,
                            'data-orientation': c.orientation,
                            role: `tabpanel`,
                            'aria-labelledby': l,
                            hidden: !n,
                            id: u,
                            tabIndex: 0,
                            ...s,
                            ref: t,
                            style: {
                                ...e.style,
                                animationDuration: p.current ? `0s` : void 0,
                            },
                            children: n && o,
                        }),
                })
            );
        }, `TabsContent`),
    );
function P(e, t) {
    return `${e}-trigger-${t}`;
}
y(P, `makeTriggerId`);
function F(e, t) {
    return `${e}-content-${t}`;
}
y(F, `makeContentId`);
function I(e) {
    let t = (0, h.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(`flex flex-col gap-4`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(D, { 'data-slot': `tabs`, className: i, ...r })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function L(e) {
    let t = (0, h.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(
              `inline-flex h-9 w-fit items-center justify-center rounded-lg border border-border/60 bg-secondary p-1 text-secondary-foreground/80`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(k, {
                  'data-slot': `tabs-list`,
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
function R(e) {
    let t = (0, h.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(
              `group inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1 text-sm font-medium whitespace-nowrap text-secondary-foreground/75 transition-colors outline-none hover:text-secondary-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xs [&_svg]:pointer-events-none [&_svg]:shrink-0`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(j, {
                  'data-slot': `tabs-trigger`,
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
function z(e) {
    let t = (0, h.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = m(`flex-1 outline-none`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, _.jsx)(N, {
                  'data-slot': `tabs-content`,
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
export { R as i, z as n, L as r, I as t };
