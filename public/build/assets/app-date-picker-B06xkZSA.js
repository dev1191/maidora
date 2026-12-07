import { n as e, r as t } from './rolldown-runtime-XKyaHtl9.js';
import { n, r, t as i } from './jsx-runtime-JNKNqq_b.js';
import { t as a } from './calendar-DiJhV7Yu.js';
import { t as o } from './clock-CBrVRhHk.js';
import { Gn as s, Tn as c, kn as l } from './app-vZQhOQgb.js';
import { t as u } from './input-error-CZqAxwrS.js';
import { n as d, t as f } from './button-CA1PmE-k.js';
import { t as p } from './utils-eYyV2iIu.js';
import { t as m } from './chevron-down-BjuDdqj6.js';
import { t as h } from './createLucideIcon-i3ETMZdy.js';
import { t as g } from './label-DpFyToQa.js';
import { t as _ } from './dist-wxbqfqV1.js';
import { n as v, r as y, t as b } from './dist-B_suMnOA.js';
import { i as x, n as S } from './dist-DngB6fG_.js';
import { n as ee } from './dist-CkUBc4RO.js';
import {
    a as C,
    c as w,
    i as T,
    l as te,
    n as ne,
    o as re,
    r as ie,
    s as ae,
    t as oe,
} from './es2015-DMbxngrN.js';
import { t as E } from './dist-jcCtvYGh.js';
import { a as se, i as D, n as O, t as k } from './dist-D49N18wT.js';
import { t as ce } from './dist-1DsgL3Si.js';
var A = h(`ChevronLeft`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
    j = t(r(), 1),
    M = i(),
    le = Object.defineProperty,
    N = (e, t) => le(e, `name`, { value: t, configurable: !0 }),
    ue = `Popover`,
    [P, F] = ee(ue, [se]),
    I = se(),
    [de, L] = P(ue),
    fe = N((e) => {
        let {
                __scopePopover: t,
                children: n,
                open: r,
                defaultOpen: i,
                onOpenChange: a,
                modal: o = !1,
            } = e,
            s = I(t),
            c = j.useRef(null),
            [l, u] = j.useState(!1),
            [d, f] = j.useState(0),
            [p, m] = j.useState(0),
            [h, g] = b({
                prop: r,
                defaultProp: i ?? !1,
                onChange: a,
                caller: ue,
            });
        return (0, M.jsx)(k, {
            ...s,
            children: (0, M.jsx)(de, {
                scope: t,
                contentId: E(),
                titleId: E(),
                descriptionId: E(),
                titlePresent: d > 0,
                descriptionPresent: p > 0,
                setTitleCount: f,
                setDescriptionCount: m,
                triggerRef: c,
                open: h,
                onOpenChange: g,
                onOpenToggle: j.useCallback(() => g((e) => !e), [g]),
                hasCustomAnchor: l,
                onCustomAnchorAdd: j.useCallback(() => u(!0), []),
                onCustomAnchorRemove: j.useCallback(() => u(!1), []),
                modal: o,
                children: n,
            }),
        });
    }, `Popover`),
    pe = `PopoverTrigger`,
    R = j.forwardRef(
        N(function (e, t) {
            let { __scopePopover: n, ...r } = e,
                i = L(pe, n),
                a = I(n),
                o = x(t, i.triggerRef),
                s = (0, M.jsx)(ce.button, {
                    type: `button`,
                    'aria-haspopup': `dialog`,
                    'aria-expanded': i.open,
                    'aria-controls': i.open ? i.contentId : void 0,
                    'data-state': z(i.open),
                    ...r,
                    ref: o,
                    onClick: y(e.onClick, i.onOpenToggle),
                });
            return i.hasCustomAnchor
                ? s
                : (0, M.jsx)(O, { asChild: !0, ...a, children: s });
        }, `PopoverTrigger`),
    ),
    me = `PopoverPortal`,
    [he, ge] = P(me, { forceMount: void 0 }),
    _e = N((e) => {
        let { __scopePopover: t, forceMount: n, children: r, container: i } = e,
            a = L(me, t);
        return (0, M.jsx)(he, {
            scope: t,
            forceMount: n,
            children: (0, M.jsx)(v, {
                present: n || a.open,
                children: (0, M.jsx)(T, {
                    asChild: !0,
                    container: i,
                    children: r,
                }),
            }),
        });
    }, `PopoverPortal`),
    ve = `PopoverContent`,
    ye = j.forwardRef(
        N(function (e, t) {
            let n = ge(ve, e.__scopePopover),
                { forceMount: r = n.forceMount, ...i } = e,
                a = L(ve, e.__scopePopover);
            return (0, M.jsx)(v, {
                present: r || a.open,
                children: a.modal
                    ? (0, M.jsx)(xe, { ...i, ref: t })
                    : (0, M.jsx)(Se, { ...i, ref: t }),
            });
        }, `PopoverContent`),
    ),
    be = S(`PopoverContent.RemoveScroll`),
    xe = j.forwardRef(
        N(function (e, t) {
            let n = L(ve, e.__scopePopover),
                r = j.useRef(null),
                i = x(t, r),
                a = j.useRef(!1),
                { nodes: o, registry: s } = w();
            return (
                j.useEffect(() => {
                    let e = r.current;
                    if (e) return oe(e);
                }, []),
                (0, M.jsx)(ne, {
                    as: be,
                    allowPinchZoom: !0,
                    shards: j.useMemo(
                        () => [r, ...o.map((e) => ({ current: e }))],
                        [r, o],
                    ),
                    children: (0, M.jsx)(Ce, {
                        ...e,
                        ref: i,
                        branchNodes: o,
                        branchRegistry: s,
                        trapFocus: n.open,
                        disableOutsidePointerEvents: !0,
                        onCloseAutoFocus: y(e.onCloseAutoFocus, (e) => {
                            (e.preventDefault(),
                                a.current || n.triggerRef.current?.focus());
                        }),
                        onPointerDownOutside: y(
                            e.onPointerDownOutside,
                            (e) => {
                                let t = e.detail.originalEvent,
                                    n = t.button === 0 && t.ctrlKey === !0,
                                    r = t.button === 2 || n;
                                a.current = r;
                            },
                            { checkForDefaultPrevented: !1 },
                        ),
                        onFocusOutside: y(
                            e.onFocusOutside,
                            (e) => e.preventDefault(),
                            { checkForDefaultPrevented: !1 },
                        ),
                    }),
                })
            );
        }, `PopoverContentModal`),
    ),
    Se = j.forwardRef(
        N(function (e, t) {
            let n = L(ve, e.__scopePopover),
                r = j.useRef(!1),
                i = j.useRef(!1);
            return (0, M.jsx)(Ce, {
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
        }, `PopoverContentNonModal`),
    ),
    Ce = j.forwardRef(
        N(function (e, t) {
            let {
                    __scopePopover: n,
                    trapFocus: r,
                    onOpenAutoFocus: i,
                    onCloseAutoFocus: a,
                    disableOutsidePointerEvents: o,
                    onEscapeKeyDown: s,
                    onPointerDownOutside: c,
                    onFocusOutside: l,
                    onInteractOutside: u,
                    'aria-describedby': d,
                    branchNodes: f,
                    branchRegistry: p,
                    ...m
                } = e,
                h = L(ve, n),
                g = I(n),
                [_, v] = j.useState(null),
                y = x(t, v);
            return (
                ae(_),
                ie(),
                (0, M.jsx)(re, {
                    registry: p,
                    children: (0, M.jsx)(C, {
                        asChild: !0,
                        loop: !0,
                        trapped: r,
                        branches: f,
                        onMountAutoFocus: i,
                        onUnmountAutoFocus: a,
                        children: (0, M.jsx)(te, {
                            asChild: !0,
                            disableOutsidePointerEvents: o,
                            onInteractOutside: u,
                            onEscapeKeyDown: s,
                            onPointerDownOutside: c,
                            onFocusOutside: l,
                            onDismiss: () => h.onOpenChange(!1),
                            deferPointerDownOutside: !0,
                            children: (0, M.jsx)(D, {
                                'data-state': z(h.open),
                                role: `dialog`,
                                id: h.contentId,
                                'aria-labelledby': h.titlePresent
                                    ? h.titleId
                                    : void 0,
                                'aria-describedby': h.descriptionPresent
                                    ? we(d, h.descriptionId)
                                    : d,
                                ...g,
                                ...m,
                                ref: y,
                                style: {
                                    ...m.style,
                                    '--radix-popover-content-transform-origin': `var(--radix-popper-transform-origin)`,
                                    '--radix-popover-content-available-width': `var(--radix-popper-available-width)`,
                                    '--radix-popover-content-available-height': `var(--radix-popper-available-height)`,
                                    '--radix-popover-trigger-width': `var(--radix-popper-anchor-width)`,
                                    '--radix-popover-trigger-height': `var(--radix-popper-anchor-height)`,
                                },
                            }),
                        }),
                    }),
                })
            );
        }, `PopoverContentImpl`),
    );
function z(e) {
    return e ? `open` : `closed`;
}
N(z, `getState`);
function we(...e) {
    let t = new Set();
    for (let n of e)
        if (typeof n == `string`)
            for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
    return t.size > 0 ? Array.from(t).join(` `) : void 0;
}
N(we, `concatAriaDescribedby`);
var Te = 6048e5,
    Ee = 864e5,
    De = 6e4,
    Oe = 36e5,
    ke = 1e3,
    Ae = Symbol.for(`constructDateFrom`);
function B(e, t) {
    return typeof e == `function`
        ? e(t)
        : e && typeof e == `object` && Ae in e
          ? e[Ae](t)
          : e instanceof Date
            ? new e.constructor(t)
            : new Date(t);
}
function V(e, t) {
    return B(t || e, e);
}
function je(e, t, n) {
    let r = V(e, n?.in);
    return isNaN(t) ? B(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function Me(e, t, n) {
    let r = V(e, n?.in);
    if (isNaN(t)) return B(n?.in || e, NaN);
    if (!t) return r;
    let i = r.getDate(),
        a = B(n?.in || e, r.getTime());
    return (
        a.setMonth(r.getMonth() + t + 1, 0),
        i >= a.getDate()
            ? a
            : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r)
    );
}
var Ne = {};
function H() {
    return Ne;
}
function U(e, t) {
    let n = H(),
        r =
            t?.weekStartsOn ??
            t?.locale?.options?.weekStartsOn ??
            n.weekStartsOn ??
            n.locale?.options?.weekStartsOn ??
            0,
        i = V(e, t?.in),
        a = i.getDay(),
        o = (a < r ? 7 : 0) + a - r;
    return (i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i);
}
function W(e, t) {
    return U(e, { ...t, weekStartsOn: 1 });
}
function Pe(e, t) {
    let n = V(e, t?.in),
        r = n.getFullYear(),
        i = B(n, 0);
    (i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0));
    let a = W(i),
        o = B(n, 0);
    (o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0));
    let s = W(o);
    return n.getTime() >= a.getTime()
        ? r + 1
        : n.getTime() >= s.getTime()
          ? r
          : r - 1;
}
function Fe(e) {
    let t = V(e),
        n = new Date(
            Date.UTC(
                t.getFullYear(),
                t.getMonth(),
                t.getDate(),
                t.getHours(),
                t.getMinutes(),
                t.getSeconds(),
                t.getMilliseconds(),
            ),
        );
    return (n.setUTCFullYear(t.getFullYear()), +e - n);
}
function Ie(e, ...t) {
    let n = B.bind(null, e || t.find((e) => typeof e == `object`));
    return t.map(n);
}
function Le(e, t) {
    let n = V(e, t?.in);
    return (n.setHours(0, 0, 0, 0), n);
}
function Re(e, t, n) {
    let [r, i] = Ie(n?.in, e, t),
        a = Le(r),
        o = Le(i),
        s = +a - Fe(a),
        c = +o - Fe(o);
    return Math.round((s - c) / Ee);
}
function ze(e, t) {
    let n = Pe(e, t),
        r = B(t?.in || e, 0);
    return (r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), W(r));
}
function Be(e, t, n) {
    return je(e, t * 7, n);
}
function Ve(e, t, n) {
    return Me(e, t * 12, n);
}
function He(e, t) {
    let n,
        r = t?.in;
    return (
        e.forEach((e) => {
            !r && typeof e == `object` && (r = B.bind(null, e));
            let t = V(e, r);
            (!n || n < t || isNaN(+t)) && (n = t);
        }),
        B(r, n || NaN)
    );
}
function Ue(e, t) {
    let n,
        r = t?.in;
    return (
        e.forEach((e) => {
            !r && typeof e == `object` && (r = B.bind(null, e));
            let t = V(e, r);
            (!n || n > t || isNaN(+t)) && (n = t);
        }),
        B(r, n || NaN)
    );
}
function We(e, t, n) {
    let [r, i] = Ie(n?.in, e, t);
    return +Le(r) == +Le(i);
}
function Ge(e) {
    return (
        e instanceof Date ||
        (typeof e == `object` &&
            Object.prototype.toString.call(e) === `[object Date]`)
    );
}
function Ke(e) {
    return !((!Ge(e) && typeof e != `number`) || isNaN(+V(e)));
}
function qe(e, t, n) {
    let [r, i] = Ie(n?.in, e, t),
        a = r.getFullYear() - i.getFullYear(),
        o = r.getMonth() - i.getMonth();
    return a * 12 + o;
}
function Je(e, t) {
    let n = V(e, t?.in),
        r = n.getMonth();
    return (
        n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n
    );
}
function Ye(e, t) {
    let [n, r] = Ie(e, t.start, t.end);
    return { start: n, end: r };
}
function Xe(e, t) {
    let { start: n, end: r } = Ye(t?.in, e),
        i = +n > +r,
        a = i ? +n : +r,
        o = i ? r : n;
    (o.setHours(0, 0, 0, 0), o.setDate(1));
    let s = t?.step ?? 1;
    if (!s) return [];
    s < 0 && ((s = -s), (i = !i));
    let c = [];
    for (; +o <= a;) (c.push(B(n, o)), o.setMonth(o.getMonth() + s));
    return i ? c.reverse() : c;
}
function Ze(e, t) {
    let n = V(e, t?.in);
    return (n.setDate(1), n.setHours(0, 0, 0, 0), n);
}
function Qe(e, t) {
    let n = V(e, t?.in),
        r = n.getFullYear();
    return (n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n);
}
function $e(e, t) {
    let n = V(e, t?.in);
    return (n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n);
}
function et(e, t) {
    let { start: n, end: r } = Ye(t?.in, e),
        i = +n > +r,
        a = i ? +n : +r,
        o = i ? r : n;
    (o.setHours(0, 0, 0, 0), o.setMonth(0, 1));
    let s = t?.step ?? 1;
    if (!s) return [];
    s < 0 && ((s = -s), (i = !i));
    let c = [];
    for (; +o <= a;) (c.push(B(n, o)), o.setFullYear(o.getFullYear() + s));
    return i ? c.reverse() : c;
}
function tt(e, t) {
    let n = H(),
        r =
            t?.weekStartsOn ??
            t?.locale?.options?.weekStartsOn ??
            n.weekStartsOn ??
            n.locale?.options?.weekStartsOn ??
            0,
        i = V(e, t?.in),
        a = i.getDay(),
        o = (a < r ? -7 : 0) + 6 - (a - r);
    return (i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i);
}
function nt(e, t) {
    return tt(e, { ...t, weekStartsOn: 1 });
}
var rt = {
        lessThanXSeconds: {
            one: `less than a second`,
            other: `less than {{count}} seconds`,
        },
        xSeconds: { one: `1 second`, other: `{{count}} seconds` },
        halfAMinute: `half a minute`,
        lessThanXMinutes: {
            one: `less than a minute`,
            other: `less than {{count}} minutes`,
        },
        xMinutes: { one: `1 minute`, other: `{{count}} minutes` },
        aboutXHours: { one: `about 1 hour`, other: `about {{count}} hours` },
        xHours: { one: `1 hour`, other: `{{count}} hours` },
        xDays: { one: `1 day`, other: `{{count}} days` },
        aboutXWeeks: { one: `about 1 week`, other: `about {{count}} weeks` },
        xWeeks: { one: `1 week`, other: `{{count}} weeks` },
        aboutXMonths: { one: `about 1 month`, other: `about {{count}} months` },
        xMonths: { one: `1 month`, other: `{{count}} months` },
        aboutXYears: { one: `about 1 year`, other: `about {{count}} years` },
        xYears: { one: `1 year`, other: `{{count}} years` },
        overXYears: { one: `over 1 year`, other: `over {{count}} years` },
        almostXYears: { one: `almost 1 year`, other: `almost {{count}} years` },
    },
    it = (e, t, n) => {
        let r,
            i = rt[e];
        return (
            (r =
                typeof i == `string`
                    ? i
                    : t === 1
                      ? i.one
                      : i.other.replace(`{{count}}`, t.toString())),
            n?.addSuffix
                ? n.comparison && n.comparison > 0
                    ? `in ` + r
                    : r + ` ago`
                : r
        );
    };
function at(e) {
    return (t = {}) => {
        let n = t.width ? String(t.width) : e.defaultWidth;
        return e.formats[n] || e.formats[e.defaultWidth];
    };
}
var ot = {
        date: at({
            formats: {
                full: `EEEE, MMMM do, y`,
                long: `MMMM do, y`,
                medium: `MMM d, y`,
                short: `MM/dd/yyyy`,
            },
            defaultWidth: `full`,
        }),
        time: at({
            formats: {
                full: `h:mm:ss a zzzz`,
                long: `h:mm:ss a z`,
                medium: `h:mm:ss a`,
                short: `h:mm a`,
            },
            defaultWidth: `full`,
        }),
        dateTime: at({
            formats: {
                full: `{{date}} 'at' {{time}}`,
                long: `{{date}} 'at' {{time}}`,
                medium: `{{date}}, {{time}}`,
                short: `{{date}}, {{time}}`,
            },
            defaultWidth: `full`,
        }),
    },
    st = {
        lastWeek: `'last' eeee 'at' p`,
        yesterday: `'yesterday at' p`,
        today: `'today at' p`,
        tomorrow: `'tomorrow at' p`,
        nextWeek: `eeee 'at' p`,
        other: `P`,
    },
    ct = (e, t, n, r) => st[e];
function lt(e) {
    return (t, n) => {
        let r = n?.context ? String(n.context) : `standalone`,
            i;
        if (r === `formatting` && e.formattingValues) {
            let t = e.defaultFormattingWidth || e.defaultWidth,
                r = n?.width ? String(n.width) : t;
            i = e.formattingValues[r] || e.formattingValues[t];
        } else {
            let t = e.defaultWidth,
                r = n?.width ? String(n.width) : e.defaultWidth;
            i = e.values[r] || e.values[t];
        }
        let a = e.argumentCallback ? e.argumentCallback(t) : t;
        return i[a];
    };
}
var ut = {
    ordinalNumber: (e, t) => {
        let n = Number(e),
            r = n % 100;
        if (r > 20 || r < 10)
            switch (r % 10) {
                case 1:
                    return n + `st`;
                case 2:
                    return n + `nd`;
                case 3:
                    return n + `rd`;
            }
        return n + `th`;
    },
    era: lt({
        values: {
            narrow: [`B`, `A`],
            abbreviated: [`BC`, `AD`],
            wide: [`Before Christ`, `Anno Domini`],
        },
        defaultWidth: `wide`,
    }),
    quarter: lt({
        values: {
            narrow: [`1`, `2`, `3`, `4`],
            abbreviated: [`Q1`, `Q2`, `Q3`, `Q4`],
            wide: [`1st quarter`, `2nd quarter`, `3rd quarter`, `4th quarter`],
        },
        defaultWidth: `wide`,
        argumentCallback: (e) => e - 1,
    }),
    month: lt({
        values: {
            narrow: [
                `J`,
                `F`,
                `M`,
                `A`,
                `M`,
                `J`,
                `J`,
                `A`,
                `S`,
                `O`,
                `N`,
                `D`,
            ],
            abbreviated: [
                `Jan`,
                `Feb`,
                `Mar`,
                `Apr`,
                `May`,
                `Jun`,
                `Jul`,
                `Aug`,
                `Sep`,
                `Oct`,
                `Nov`,
                `Dec`,
            ],
            wide: [
                `January`,
                `February`,
                `March`,
                `April`,
                `May`,
                `June`,
                `July`,
                `August`,
                `September`,
                `October`,
                `November`,
                `December`,
            ],
        },
        defaultWidth: `wide`,
    }),
    day: lt({
        values: {
            narrow: [`S`, `M`, `T`, `W`, `T`, `F`, `S`],
            short: [`Su`, `Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`],
            abbreviated: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
            wide: [
                `Sunday`,
                `Monday`,
                `Tuesday`,
                `Wednesday`,
                `Thursday`,
                `Friday`,
                `Saturday`,
            ],
        },
        defaultWidth: `wide`,
    }),
    dayPeriod: lt({
        values: {
            narrow: {
                am: `a`,
                pm: `p`,
                midnight: `mi`,
                noon: `n`,
                morning: `morning`,
                afternoon: `afternoon`,
                evening: `evening`,
                night: `night`,
            },
            abbreviated: {
                am: `AM`,
                pm: `PM`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `morning`,
                afternoon: `afternoon`,
                evening: `evening`,
                night: `night`,
            },
            wide: {
                am: `a.m.`,
                pm: `p.m.`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `morning`,
                afternoon: `afternoon`,
                evening: `evening`,
                night: `night`,
            },
        },
        defaultWidth: `wide`,
        formattingValues: {
            narrow: {
                am: `a`,
                pm: `p`,
                midnight: `mi`,
                noon: `n`,
                morning: `in the morning`,
                afternoon: `in the afternoon`,
                evening: `in the evening`,
                night: `at night`,
            },
            abbreviated: {
                am: `AM`,
                pm: `PM`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `in the morning`,
                afternoon: `in the afternoon`,
                evening: `in the evening`,
                night: `at night`,
            },
            wide: {
                am: `a.m.`,
                pm: `p.m.`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `in the morning`,
                afternoon: `in the afternoon`,
                evening: `in the evening`,
                night: `at night`,
            },
        },
        defaultFormattingWidth: `wide`,
    }),
};
function dt(e) {
    return (t, n = {}) => {
        let r = n.width,
            i =
                (r && e.matchPatterns[r]) ||
                e.matchPatterns[e.defaultMatchWidth],
            a = t.match(i);
        if (!a) return null;
        let o = a[0],
            s =
                (r && e.parsePatterns[r]) ||
                e.parsePatterns[e.defaultParseWidth],
            c = Array.isArray(s)
                ? pt(s, (e) => e.test(o))
                : ft(s, (e) => e.test(o)),
            l;
        ((l = e.valueCallback ? e.valueCallback(c) : c),
            (l = n.valueCallback ? n.valueCallback(l) : l));
        let u = t.slice(o.length);
        return { value: l, rest: u };
    };
}
function ft(e, t) {
    for (let n in e)
        if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function pt(e, t) {
    for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function mt(e) {
    return (t, n = {}) => {
        let r = t.match(e.matchPattern);
        if (!r) return null;
        let i = r[0],
            a = t.match(e.parsePattern);
        if (!a) return null;
        let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
        o = n.valueCallback ? n.valueCallback(o) : o;
        let s = t.slice(i.length);
        return { value: o, rest: s };
    };
}
var ht = {
    code: `en-US`,
    formatDistance: it,
    formatLong: ot,
    formatRelative: ct,
    localize: ut,
    match: {
        ordinalNumber: mt({
            matchPattern: /^(\d+)(th|st|nd|rd)?/i,
            parsePattern: /\d+/i,
            valueCallback: (e) => parseInt(e, 10),
        }),
        era: dt({
            matchPatterns: {
                narrow: /^(b|a)/i,
                abbreviated:
                    /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
                wide: /^(before christ|before common era|anno domini|common era)/i,
            },
            defaultMatchWidth: `wide`,
            parsePatterns: { any: [/^b/i, /^(a|c)/i] },
            defaultParseWidth: `any`,
        }),
        quarter: dt({
            matchPatterns: {
                narrow: /^[1234]/i,
                abbreviated: /^q[1234]/i,
                wide: /^[1234](th|st|nd|rd)? quarter/i,
            },
            defaultMatchWidth: `wide`,
            parsePatterns: { any: [/1/i, /2/i, /3/i, /4/i] },
            defaultParseWidth: `any`,
            valueCallback: (e) => e + 1,
        }),
        month: dt({
            matchPatterns: {
                narrow: /^[jfmasond]/i,
                abbreviated:
                    /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
                wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
            },
            defaultMatchWidth: `wide`,
            parsePatterns: {
                narrow: [
                    /^j/i,
                    /^f/i,
                    /^m/i,
                    /^a/i,
                    /^m/i,
                    /^j/i,
                    /^j/i,
                    /^a/i,
                    /^s/i,
                    /^o/i,
                    /^n/i,
                    /^d/i,
                ],
                any: [
                    /^ja/i,
                    /^f/i,
                    /^mar/i,
                    /^ap/i,
                    /^may/i,
                    /^jun/i,
                    /^jul/i,
                    /^au/i,
                    /^s/i,
                    /^o/i,
                    /^n/i,
                    /^d/i,
                ],
            },
            defaultParseWidth: `any`,
        }),
        day: dt({
            matchPatterns: {
                narrow: /^[smtwf]/i,
                short: /^(su|mo|tu|we|th|fr|sa)/i,
                abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
                wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
            },
            defaultMatchWidth: `wide`,
            parsePatterns: {
                narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
                any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
            },
            defaultParseWidth: `any`,
        }),
        dayPeriod: dt({
            matchPatterns: {
                narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
                any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
            },
            defaultMatchWidth: `any`,
            parsePatterns: {
                any: {
                    am: /^a/i,
                    pm: /^p/i,
                    midnight: /^mi/i,
                    noon: /^no/i,
                    morning: /morning/i,
                    afternoon: /afternoon/i,
                    evening: /evening/i,
                    night: /night/i,
                },
            },
            defaultParseWidth: `any`,
        }),
    },
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
};
function gt(e, t) {
    let n = V(e, t?.in);
    return Re(n, $e(n)) + 1;
}
function _t(e, t) {
    let n = V(e, t?.in),
        r = +W(n) - ze(n);
    return Math.round(r / Te) + 1;
}
function vt(e, t) {
    let n = V(e, t?.in),
        r = n.getFullYear(),
        i = H(),
        a =
            t?.firstWeekContainsDate ??
            t?.locale?.options?.firstWeekContainsDate ??
            i.firstWeekContainsDate ??
            i.locale?.options?.firstWeekContainsDate ??
            1,
        o = B(t?.in || e, 0);
    (o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0));
    let s = U(o, t),
        c = B(t?.in || e, 0);
    (c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0));
    let l = U(c, t);
    return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function yt(e, t) {
    let n = H(),
        r =
            t?.firstWeekContainsDate ??
            t?.locale?.options?.firstWeekContainsDate ??
            n.firstWeekContainsDate ??
            n.locale?.options?.firstWeekContainsDate ??
            1,
        i = vt(e, t),
        a = B(t?.in || e, 0);
    return (a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), U(a, t));
}
function bt(e, t) {
    let n = V(e, t?.in),
        r = +U(n, t) - yt(n, t);
    return Math.round(r / Te) + 1;
}
function G(e, t) {
    return (e < 0 ? `-` : ``) + Math.abs(e).toString().padStart(t, `0`);
}
var xt = {
        y(e, t) {
            let n = e.getFullYear(),
                r = n > 0 ? n : 1 - n;
            return G(t === `yy` ? r % 100 : r, t.length);
        },
        M(e, t) {
            let n = e.getMonth();
            return t === `M` ? String(n + 1) : G(n + 1, 2);
        },
        d(e, t) {
            return G(e.getDate(), t.length);
        },
        a(e, t) {
            let n = e.getHours() / 12 >= 1 ? `pm` : `am`;
            switch (t) {
                case `a`:
                case `aa`:
                    return n.toUpperCase();
                case `aaa`:
                    return n;
                case `aaaaa`:
                    return n[0];
                default:
                    return n === `am` ? `a.m.` : `p.m.`;
            }
        },
        h(e, t) {
            return G(e.getHours() % 12 || 12, t.length);
        },
        H(e, t) {
            return G(e.getHours(), t.length);
        },
        m(e, t) {
            return G(e.getMinutes(), t.length);
        },
        s(e, t) {
            return G(e.getSeconds(), t.length);
        },
        S(e, t) {
            let n = t.length,
                r = e.getMilliseconds();
            return G(Math.trunc(r * 10 ** (n - 3)), t.length);
        },
    },
    St = {
        am: `am`,
        pm: `pm`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`,
    },
    Ct = {
        G: function (e, t, n) {
            let r = +(e.getFullYear() > 0);
            switch (t) {
                case `G`:
                case `GG`:
                case `GGG`:
                    return n.era(r, { width: `abbreviated` });
                case `GGGGG`:
                    return n.era(r, { width: `narrow` });
                default:
                    return n.era(r, { width: `wide` });
            }
        },
        y: function (e, t, n) {
            if (t === `yo`) {
                let t = e.getFullYear(),
                    r = t > 0 ? t : 1 - t;
                return n.ordinalNumber(r, { unit: `year` });
            }
            return xt.y(e, t);
        },
        Y: function (e, t, n, r) {
            let i = vt(e, r),
                a = i > 0 ? i : 1 - i;
            return t === `YY`
                ? G(a % 100, 2)
                : t === `Yo`
                  ? n.ordinalNumber(a, { unit: `year` })
                  : G(a, t.length);
        },
        R: function (e, t) {
            return G(Pe(e), t.length);
        },
        u: function (e, t) {
            return G(e.getFullYear(), t.length);
        },
        Q: function (e, t, n) {
            let r = Math.ceil((e.getMonth() + 1) / 3);
            switch (t) {
                case `Q`:
                    return String(r);
                case `QQ`:
                    return G(r, 2);
                case `Qo`:
                    return n.ordinalNumber(r, { unit: `quarter` });
                case `QQQ`:
                    return n.quarter(r, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `QQQQQ`:
                    return n.quarter(r, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return n.quarter(r, {
                        width: `wide`,
                        context: `formatting`,
                    });
            }
        },
        q: function (e, t, n) {
            let r = Math.ceil((e.getMonth() + 1) / 3);
            switch (t) {
                case `q`:
                    return String(r);
                case `qq`:
                    return G(r, 2);
                case `qo`:
                    return n.ordinalNumber(r, { unit: `quarter` });
                case `qqq`:
                    return n.quarter(r, {
                        width: `abbreviated`,
                        context: `standalone`,
                    });
                case `qqqqq`:
                    return n.quarter(r, {
                        width: `narrow`,
                        context: `standalone`,
                    });
                default:
                    return n.quarter(r, {
                        width: `wide`,
                        context: `standalone`,
                    });
            }
        },
        M: function (e, t, n) {
            let r = e.getMonth();
            switch (t) {
                case `M`:
                case `MM`:
                    return xt.M(e, t);
                case `Mo`:
                    return n.ordinalNumber(r + 1, { unit: `month` });
                case `MMM`:
                    return n.month(r, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `MMMMM`:
                    return n.month(r, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return n.month(r, { width: `wide`, context: `formatting` });
            }
        },
        L: function (e, t, n) {
            let r = e.getMonth();
            switch (t) {
                case `L`:
                    return String(r + 1);
                case `LL`:
                    return G(r + 1, 2);
                case `Lo`:
                    return n.ordinalNumber(r + 1, { unit: `month` });
                case `LLL`:
                    return n.month(r, {
                        width: `abbreviated`,
                        context: `standalone`,
                    });
                case `LLLLL`:
                    return n.month(r, {
                        width: `narrow`,
                        context: `standalone`,
                    });
                default:
                    return n.month(r, { width: `wide`, context: `standalone` });
            }
        },
        w: function (e, t, n, r) {
            let i = bt(e, r);
            return t === `wo`
                ? n.ordinalNumber(i, { unit: `week` })
                : G(i, t.length);
        },
        I: function (e, t, n) {
            let r = _t(e);
            return t === `Io`
                ? n.ordinalNumber(r, { unit: `week` })
                : G(r, t.length);
        },
        d: function (e, t, n) {
            return t === `do`
                ? n.ordinalNumber(e.getDate(), { unit: `date` })
                : xt.d(e, t);
        },
        D: function (e, t, n) {
            let r = gt(e);
            return t === `Do`
                ? n.ordinalNumber(r, { unit: `dayOfYear` })
                : G(r, t.length);
        },
        E: function (e, t, n) {
            let r = e.getDay();
            switch (t) {
                case `E`:
                case `EE`:
                case `EEE`:
                    return n.day(r, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `EEEEE`:
                    return n.day(r, { width: `narrow`, context: `formatting` });
                case `EEEEEE`:
                    return n.day(r, { width: `short`, context: `formatting` });
                default:
                    return n.day(r, { width: `wide`, context: `formatting` });
            }
        },
        e: function (e, t, n, r) {
            let i = e.getDay(),
                a = (i - r.weekStartsOn + 8) % 7 || 7;
            switch (t) {
                case `e`:
                    return String(a);
                case `ee`:
                    return G(a, 2);
                case `eo`:
                    return n.ordinalNumber(a, { unit: `day` });
                case `eee`:
                    return n.day(i, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `eeeee`:
                    return n.day(i, { width: `narrow`, context: `formatting` });
                case `eeeeee`:
                    return n.day(i, { width: `short`, context: `formatting` });
                default:
                    return n.day(i, { width: `wide`, context: `formatting` });
            }
        },
        c: function (e, t, n, r) {
            let i = e.getDay(),
                a = (i - r.weekStartsOn + 8) % 7 || 7;
            switch (t) {
                case `c`:
                    return String(a);
                case `cc`:
                    return G(a, t.length);
                case `co`:
                    return n.ordinalNumber(a, { unit: `day` });
                case `ccc`:
                    return n.day(i, {
                        width: `abbreviated`,
                        context: `standalone`,
                    });
                case `ccccc`:
                    return n.day(i, { width: `narrow`, context: `standalone` });
                case `cccccc`:
                    return n.day(i, { width: `short`, context: `standalone` });
                default:
                    return n.day(i, { width: `wide`, context: `standalone` });
            }
        },
        i: function (e, t, n) {
            let r = e.getDay(),
                i = r === 0 ? 7 : r;
            switch (t) {
                case `i`:
                    return String(i);
                case `ii`:
                    return G(i, t.length);
                case `io`:
                    return n.ordinalNumber(i, { unit: `day` });
                case `iii`:
                    return n.day(r, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `iiiii`:
                    return n.day(r, { width: `narrow`, context: `formatting` });
                case `iiiiii`:
                    return n.day(r, { width: `short`, context: `formatting` });
                default:
                    return n.day(r, { width: `wide`, context: `formatting` });
            }
        },
        a: function (e, t, n) {
            let r = e.getHours() / 12 >= 1 ? `pm` : `am`;
            switch (t) {
                case `a`:
                case `aa`:
                    return n.dayPeriod(r, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `aaa`:
                    return n
                        .dayPeriod(r, {
                            width: `abbreviated`,
                            context: `formatting`,
                        })
                        .toLowerCase();
                case `aaaaa`:
                    return n.dayPeriod(r, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return n.dayPeriod(r, {
                        width: `wide`,
                        context: `formatting`,
                    });
            }
        },
        b: function (e, t, n) {
            let r = e.getHours(),
                i;
            switch (
                ((i =
                    r === 12
                        ? St.noon
                        : r === 0
                          ? St.midnight
                          : r / 12 >= 1
                            ? `pm`
                            : `am`),
                t)
            ) {
                case `b`:
                case `bb`:
                    return n.dayPeriod(i, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `bbb`:
                    return n
                        .dayPeriod(i, {
                            width: `abbreviated`,
                            context: `formatting`,
                        })
                        .toLowerCase();
                case `bbbbb`:
                    return n.dayPeriod(i, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return n.dayPeriod(i, {
                        width: `wide`,
                        context: `formatting`,
                    });
            }
        },
        B: function (e, t, n) {
            let r = e.getHours(),
                i;
            switch (
                ((i =
                    r >= 17
                        ? St.evening
                        : r >= 12
                          ? St.afternoon
                          : r >= 4
                            ? St.morning
                            : St.night),
                t)
            ) {
                case `B`:
                case `BB`:
                case `BBB`:
                    return n.dayPeriod(i, {
                        width: `abbreviated`,
                        context: `formatting`,
                    });
                case `BBBBB`:
                    return n.dayPeriod(i, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return n.dayPeriod(i, {
                        width: `wide`,
                        context: `formatting`,
                    });
            }
        },
        h: function (e, t, n) {
            if (t === `ho`) {
                let t = e.getHours() % 12;
                return (
                    t === 0 && (t = 12), n.ordinalNumber(t, { unit: `hour` })
                );
            }
            return xt.h(e, t);
        },
        H: function (e, t, n) {
            return t === `Ho`
                ? n.ordinalNumber(e.getHours(), { unit: `hour` })
                : xt.H(e, t);
        },
        K: function (e, t, n) {
            let r = e.getHours() % 12;
            return t === `Ko`
                ? n.ordinalNumber(r, { unit: `hour` })
                : G(r, t.length);
        },
        k: function (e, t, n) {
            let r = e.getHours();
            return (
                r === 0 && (r = 24),
                t === `ko`
                    ? n.ordinalNumber(r, { unit: `hour` })
                    : G(r, t.length)
            );
        },
        m: function (e, t, n) {
            return t === `mo`
                ? n.ordinalNumber(e.getMinutes(), { unit: `minute` })
                : xt.m(e, t);
        },
        s: function (e, t, n) {
            return t === `so`
                ? n.ordinalNumber(e.getSeconds(), { unit: `second` })
                : xt.s(e, t);
        },
        S: function (e, t) {
            return xt.S(e, t);
        },
        X: function (e, t, n) {
            let r = e.getTimezoneOffset();
            if (r === 0) return `Z`;
            switch (t) {
                case `X`:
                    return Tt(r);
                case `XXXX`:
                case `XX`:
                    return Et(r);
                default:
                    return Et(r, `:`);
            }
        },
        x: function (e, t, n) {
            let r = e.getTimezoneOffset();
            switch (t) {
                case `x`:
                    return Tt(r);
                case `xxxx`:
                case `xx`:
                    return Et(r);
                default:
                    return Et(r, `:`);
            }
        },
        O: function (e, t, n) {
            let r = e.getTimezoneOffset();
            switch (t) {
                case `O`:
                case `OO`:
                case `OOO`:
                    return `GMT` + wt(r, `:`);
                default:
                    return `GMT` + Et(r, `:`);
            }
        },
        z: function (e, t, n) {
            let r = e.getTimezoneOffset();
            switch (t) {
                case `z`:
                case `zz`:
                case `zzz`:
                    return `GMT` + wt(r, `:`);
                default:
                    return `GMT` + Et(r, `:`);
            }
        },
        t: function (e, t, n) {
            return G(Math.trunc(e / 1e3), t.length);
        },
        T: function (e, t, n) {
            return G(+e, t.length);
        },
    };
function wt(e, t = ``) {
    let n = e > 0 ? `-` : `+`,
        r = Math.abs(e),
        i = Math.trunc(r / 60),
        a = r % 60;
    return a === 0 ? n + String(i) : n + String(i) + t + G(a, 2);
}
function Tt(e, t) {
    return e % 60 == 0
        ? (e > 0 ? `-` : `+`) + G(Math.abs(e) / 60, 2)
        : Et(e, t);
}
function Et(e, t = ``) {
    let n = e > 0 ? `-` : `+`,
        r = Math.abs(e),
        i = G(Math.trunc(r / 60), 2),
        a = G(r % 60, 2);
    return n + i + t + a;
}
var Dt = (e, t) => {
        switch (e) {
            case `P`:
                return t.date({ width: `short` });
            case `PP`:
                return t.date({ width: `medium` });
            case `PPP`:
                return t.date({ width: `long` });
            default:
                return t.date({ width: `full` });
        }
    },
    Ot = (e, t) => {
        switch (e) {
            case `p`:
                return t.time({ width: `short` });
            case `pp`:
                return t.time({ width: `medium` });
            case `ppp`:
                return t.time({ width: `long` });
            default:
                return t.time({ width: `full` });
        }
    },
    kt = {
        p: Ot,
        P: (e, t) => {
            let n = e.match(/(P+)(p+)?/) || [],
                r = n[1],
                i = n[2];
            if (!i) return Dt(e, t);
            let a;
            switch (r) {
                case `P`:
                    a = t.dateTime({ width: `short` });
                    break;
                case `PP`:
                    a = t.dateTime({ width: `medium` });
                    break;
                case `PPP`:
                    a = t.dateTime({ width: `long` });
                    break;
                default:
                    a = t.dateTime({ width: `full` });
            }
            return a
                .replace(`{{date}}`, Dt(r, t))
                .replace(`{{time}}`, Ot(i, t));
        },
    },
    At = /^D+$/,
    jt = /^Y+$/,
    Mt = [`D`, `DD`, `YY`, `YYYY`];
function Nt(e) {
    return At.test(e);
}
function Pt(e) {
    return jt.test(e);
}
function Ft(e, t, n) {
    let r = It(e, t, n);
    if ((console.warn(r), Mt.includes(e))) throw RangeError(r);
}
function It(e, t, n) {
    let r = e[0] === `Y` ? `years` : `days of the month`;
    return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var Lt = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    Rt = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    zt = /^'([^]*?)'?$/,
    Bt = /''/g,
    Vt = /[a-zA-Z]/;
function Ht(e, t, n) {
    let r = H(),
        i = n?.locale ?? r.locale ?? ht,
        a =
            n?.firstWeekContainsDate ??
            n?.locale?.options?.firstWeekContainsDate ??
            r.firstWeekContainsDate ??
            r.locale?.options?.firstWeekContainsDate ??
            1,
        o =
            n?.weekStartsOn ??
            n?.locale?.options?.weekStartsOn ??
            r.weekStartsOn ??
            r.locale?.options?.weekStartsOn ??
            0,
        s = V(e, n?.in);
    if (!Ke(s)) throw RangeError(`Invalid time value`);
    let c = t
        .match(Rt)
        .map((e) => {
            let t = e[0];
            if (t === `p` || t === `P`) {
                let n = kt[t];
                return n(e, i.formatLong);
            }
            return e;
        })
        .join(``)
        .match(Lt)
        .map((e) => {
            if (e === `''`) return { isToken: !1, value: `'` };
            let t = e[0];
            if (t === `'`) return { isToken: !1, value: Ut(e) };
            if (Ct[t]) return { isToken: !0, value: e };
            if (t.match(Vt))
                throw RangeError(
                    'Format string contains an unescaped latin alphabet character `' +
                        t +
                        '`',
                );
            return { isToken: !1, value: e };
        });
    i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
    let l = { firstWeekContainsDate: a, weekStartsOn: o, locale: i };
    return c
        .map((r) => {
            if (!r.isToken) return r.value;
            let a = r.value;
            ((!n?.useAdditionalWeekYearTokens && Pt(a)) ||
                (!n?.useAdditionalDayOfYearTokens && Nt(a))) &&
                Ft(a, t, String(e));
            let o = Ct[a[0]];
            return o(s, a, i.localize, l);
        })
        .join(``);
}
function Ut(e) {
    let t = e.match(zt);
    return t ? t[1].replace(Bt, `'`) : e;
}
function Wt(e, t) {
    let n = V(e, t?.in),
        r = n.getFullYear(),
        i = n.getMonth(),
        a = B(n, 0);
    return (a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate());
}
function Gt() {
    return Object.assign({}, H());
}
function Kt(e, t) {
    let n = V(e, t?.in).getDay();
    return n === 0 ? 7 : n;
}
function qt(e, t) {
    return V(e, t?.in).getMonth();
}
function Jt(e, t) {
    return V(e, t?.in).getFullYear();
}
function Yt(e, t) {
    return +V(e) > +V(t);
}
function Xt(e, t) {
    return +V(e) < +V(t);
}
function Zt(e, t) {
    let n = Qt(t) ? new t(0) : B(t, 0);
    return (
        n.setFullYear(e.getFullYear(), e.getMonth(), e.getDate()),
        n.setHours(
            e.getHours(),
            e.getMinutes(),
            e.getSeconds(),
            e.getMilliseconds(),
        ),
        n
    );
}
function Qt(e) {
    return typeof e == `function` && e.prototype?.constructor === e;
}
var $t = 10,
    en = class {
        subPriority = 0;
        validate(e, t) {
            return !0;
        }
    },
    tn = class extends en {
        constructor(e, t, n, r, i) {
            (super(),
                (this.value = e),
                (this.validateValue = t),
                (this.setValue = n),
                (this.priority = r),
                i && (this.subPriority = i));
        }
        validate(e, t) {
            return this.validateValue(e, this.value, t);
        }
        set(e, t, n) {
            return this.setValue(e, t, this.value, n);
        }
    },
    nn = class extends en {
        priority = $t;
        subPriority = -1;
        constructor(e, t) {
            (super(), (this.context = e || ((e) => B(t, e))));
        }
        set(e, t) {
            return t.timestampIsSet ? e : B(e, Zt(e, this.context));
        }
    },
    K = class {
        run(e, t, n, r) {
            let i = this.parse(e, t, n, r);
            return i
                ? {
                      setter: new tn(
                          i.value,
                          this.validate,
                          this.set,
                          this.priority,
                          this.subPriority,
                      ),
                      rest: i.rest,
                  }
                : null;
        }
        validate(e, t, n) {
            return !0;
        }
    },
    rn = class extends K {
        priority = 140;
        parse(e, t, n) {
            switch (t) {
                case `G`:
                case `GG`:
                case `GGG`:
                    return (
                        n.era(e, { width: `abbreviated` }) ||
                        n.era(e, { width: `narrow` })
                    );
                case `GGGGG`:
                    return n.era(e, { width: `narrow` });
                default:
                    return (
                        n.era(e, { width: `wide` }) ||
                        n.era(e, { width: `abbreviated` }) ||
                        n.era(e, { width: `narrow` })
                    );
            }
        }
        set(e, t, n) {
            return (
                (t.era = n), e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e
            );
        }
        incompatibleTokens = [`R`, `u`, `t`, `T`];
    },
    q = {
        month: /^(1[0-2]|0?\d)/,
        date: /^(3[0-1]|[0-2]?\d)/,
        dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
        week: /^(5[0-3]|[0-4]?\d)/,
        hour23h: /^(2[0-3]|[0-1]?\d)/,
        hour24h: /^(2[0-4]|[0-1]?\d)/,
        hour11h: /^(1[0-1]|0?\d)/,
        hour12h: /^(1[0-2]|0?\d)/,
        minute: /^[0-5]?\d/,
        second: /^[0-5]?\d/,
        singleDigit: /^\d/,
        twoDigits: /^\d{1,2}/,
        threeDigits: /^\d{1,3}/,
        fourDigits: /^\d{1,4}/,
        anyDigitsSigned: /^-?\d+/,
        singleDigitSigned: /^-?\d/,
        twoDigitsSigned: /^-?\d{1,2}/,
        threeDigitsSigned: /^-?\d{1,3}/,
        fourDigitsSigned: /^-?\d{1,4}/,
    },
    an = {
        basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
        basic: /^([+-])(\d{2})(\d{2})|Z/,
        basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
        extended: /^([+-])(\d{2}):(\d{2})|Z/,
        extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/,
    };
function J(e, t) {
    return e && { value: t(e.value), rest: e.rest };
}
function Y(e, t) {
    let n = t.match(e);
    return n ? { value: parseInt(n[0], 10), rest: t.slice(n[0].length) } : null;
}
function on(e, t) {
    let n = t.match(e);
    if (!n) return null;
    if (n[0] === `Z`) return { value: 0, rest: t.slice(1) };
    let r = n[1] === `+` ? 1 : -1,
        i = n[2] ? parseInt(n[2], 10) : 0,
        a = n[3] ? parseInt(n[3], 10) : 0,
        o = n[5] ? parseInt(n[5], 10) : 0;
    return {
        value: r * (i * Oe + a * De + o * ke),
        rest: t.slice(n[0].length),
    };
}
function sn(e) {
    return Y(q.anyDigitsSigned, e);
}
function X(e, t) {
    switch (e) {
        case 1:
            return Y(q.singleDigit, t);
        case 2:
            return Y(q.twoDigits, t);
        case 3:
            return Y(q.threeDigits, t);
        case 4:
            return Y(q.fourDigits, t);
        default:
            return Y(RegExp(`^\\d{1,` + e + `}`), t);
    }
}
function cn(e, t) {
    switch (e) {
        case 1:
            return Y(q.singleDigitSigned, t);
        case 2:
            return Y(q.twoDigitsSigned, t);
        case 3:
            return Y(q.threeDigitsSigned, t);
        case 4:
            return Y(q.fourDigitsSigned, t);
        default:
            return Y(RegExp(`^-?\\d{1,` + e + `}`), t);
    }
}
function ln(e) {
    switch (e) {
        case `morning`:
            return 4;
        case `evening`:
            return 17;
        case `pm`:
        case `noon`:
        case `afternoon`:
            return 12;
        default:
            return 0;
    }
}
function un(e, t) {
    let n = t > 0,
        r = n ? t : 1 - t,
        i;
    if (r <= 50) i = e || 100;
    else {
        let t = r + 50,
            n = Math.trunc(t / 100) * 100,
            a = e >= t % 100;
        i = e + n - (a ? 100 : 0);
    }
    return n ? i : 1 - i;
}
function dn(e) {
    return e % 400 == 0 || (e % 4 == 0 && e % 100 != 0);
}
var fn = class extends K {
        priority = 130;
        incompatibleTokens = [`Y`, `R`, `u`, `w`, `I`, `i`, `e`, `c`, `t`, `T`];
        parse(e, t, n) {
            let r = (e) => ({ year: e, isTwoDigitYear: t === `yy` });
            switch (t) {
                case `y`:
                    return J(X(4, e), r);
                case `yo`:
                    return J(n.ordinalNumber(e, { unit: `year` }), r);
                default:
                    return J(X(t.length, e), r);
            }
        }
        validate(e, t) {
            return t.isTwoDigitYear || t.year > 0;
        }
        set(e, t, n) {
            let r = e.getFullYear();
            if (n.isTwoDigitYear) {
                let t = un(n.year, r);
                return (e.setFullYear(t, 0, 1), e.setHours(0, 0, 0, 0), e);
            }
            let i = !(`era` in t) || t.era === 1 ? n.year : 1 - n.year;
            return (e.setFullYear(i, 0, 1), e.setHours(0, 0, 0, 0), e);
        }
    },
    pn = class extends K {
        priority = 130;
        parse(e, t, n) {
            let r = (e) => ({ year: e, isTwoDigitYear: t === `YY` });
            switch (t) {
                case `Y`:
                    return J(X(4, e), r);
                case `Yo`:
                    return J(n.ordinalNumber(e, { unit: `year` }), r);
                default:
                    return J(X(t.length, e), r);
            }
        }
        validate(e, t) {
            return t.isTwoDigitYear || t.year > 0;
        }
        set(e, t, n, r) {
            let i = vt(e, r);
            if (n.isTwoDigitYear) {
                let t = un(n.year, i);
                return (
                    e.setFullYear(t, 0, r.firstWeekContainsDate),
                    e.setHours(0, 0, 0, 0),
                    U(e, r)
                );
            }
            let a = !(`era` in t) || t.era === 1 ? n.year : 1 - n.year;
            return (
                e.setFullYear(a, 0, r.firstWeekContainsDate),
                e.setHours(0, 0, 0, 0),
                U(e, r)
            );
        }
        incompatibleTokens = [
            `y`,
            `R`,
            `u`,
            `Q`,
            `q`,
            `M`,
            `L`,
            `I`,
            `d`,
            `D`,
            `i`,
            `t`,
            `T`,
        ];
    },
    mn = class extends K {
        priority = 130;
        parse(e, t) {
            return cn(t === `R` ? 4 : t.length, e);
        }
        set(e, t, n) {
            let r = B(e, 0);
            return (r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), W(r));
        }
        incompatibleTokens = [
            `G`,
            `y`,
            `Y`,
            `u`,
            `Q`,
            `q`,
            `M`,
            `L`,
            `w`,
            `d`,
            `D`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    hn = class extends K {
        priority = 130;
        parse(e, t) {
            return cn(t === `u` ? 4 : t.length, e);
        }
        set(e, t, n) {
            return (e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `G`,
            `y`,
            `Y`,
            `R`,
            `w`,
            `I`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    gn = class extends K {
        priority = 120;
        parse(e, t, n) {
            switch (t) {
                case `Q`:
                case `QQ`:
                    return X(t.length, e);
                case `Qo`:
                    return n.ordinalNumber(e, { unit: `quarter` });
                case `QQQ`:
                    return (
                        n.quarter(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.quarter(e, { width: `narrow`, context: `formatting` })
                    );
                case `QQQQQ`:
                    return n.quarter(e, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return (
                        n.quarter(e, {
                            width: `wide`,
                            context: `formatting`,
                        }) ||
                        n.quarter(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.quarter(e, { width: `narrow`, context: `formatting` })
                    );
            }
        }
        validate(e, t) {
            return t >= 1 && t <= 4;
        }
        set(e, t, n) {
            return (e.setMonth((n - 1) * 3, 1), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `Y`,
            `R`,
            `q`,
            `M`,
            `L`,
            `w`,
            `I`,
            `d`,
            `D`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    _n = class extends K {
        priority = 120;
        parse(e, t, n) {
            switch (t) {
                case `q`:
                case `qq`:
                    return X(t.length, e);
                case `qo`:
                    return n.ordinalNumber(e, { unit: `quarter` });
                case `qqq`:
                    return (
                        n.quarter(e, {
                            width: `abbreviated`,
                            context: `standalone`,
                        }) ||
                        n.quarter(e, { width: `narrow`, context: `standalone` })
                    );
                case `qqqqq`:
                    return n.quarter(e, {
                        width: `narrow`,
                        context: `standalone`,
                    });
                default:
                    return (
                        n.quarter(e, {
                            width: `wide`,
                            context: `standalone`,
                        }) ||
                        n.quarter(e, {
                            width: `abbreviated`,
                            context: `standalone`,
                        }) ||
                        n.quarter(e, { width: `narrow`, context: `standalone` })
                    );
            }
        }
        validate(e, t) {
            return t >= 1 && t <= 4;
        }
        set(e, t, n) {
            return (e.setMonth((n - 1) * 3, 1), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `Y`,
            `R`,
            `Q`,
            `M`,
            `L`,
            `w`,
            `I`,
            `d`,
            `D`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    vn = class extends K {
        incompatibleTokens = [
            `Y`,
            `R`,
            `q`,
            `Q`,
            `L`,
            `w`,
            `I`,
            `D`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
        priority = 110;
        parse(e, t, n) {
            let r = (e) => e - 1;
            switch (t) {
                case `M`:
                    return J(Y(q.month, e), r);
                case `MM`:
                    return J(X(2, e), r);
                case `Mo`:
                    return J(n.ordinalNumber(e, { unit: `month` }), r);
                case `MMM`:
                    return (
                        n.month(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.month(e, { width: `narrow`, context: `formatting` })
                    );
                case `MMMMM`:
                    return n.month(e, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return (
                        n.month(e, { width: `wide`, context: `formatting` }) ||
                        n.month(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.month(e, { width: `narrow`, context: `formatting` })
                    );
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 11;
        }
        set(e, t, n) {
            return (e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e);
        }
    },
    yn = class extends K {
        priority = 110;
        parse(e, t, n) {
            let r = (e) => e - 1;
            switch (t) {
                case `L`:
                    return J(Y(q.month, e), r);
                case `LL`:
                    return J(X(2, e), r);
                case `Lo`:
                    return J(n.ordinalNumber(e, { unit: `month` }), r);
                case `LLL`:
                    return (
                        n.month(e, {
                            width: `abbreviated`,
                            context: `standalone`,
                        }) ||
                        n.month(e, { width: `narrow`, context: `standalone` })
                    );
                case `LLLLL`:
                    return n.month(e, {
                        width: `narrow`,
                        context: `standalone`,
                    });
                default:
                    return (
                        n.month(e, { width: `wide`, context: `standalone` }) ||
                        n.month(e, {
                            width: `abbreviated`,
                            context: `standalone`,
                        }) ||
                        n.month(e, { width: `narrow`, context: `standalone` })
                    );
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 11;
        }
        set(e, t, n) {
            return (e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `Y`,
            `R`,
            `q`,
            `Q`,
            `M`,
            `w`,
            `I`,
            `D`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    };
function bn(e, t, n) {
    let r = V(e, n?.in),
        i = bt(r, n) - t;
    return (r.setDate(r.getDate() - i * 7), V(r, n?.in));
}
var xn = class extends K {
    priority = 100;
    parse(e, t, n) {
        switch (t) {
            case `w`:
                return Y(q.week, e);
            case `wo`:
                return n.ordinalNumber(e, { unit: `week` });
            default:
                return X(t.length, e);
        }
    }
    validate(e, t) {
        return t >= 1 && t <= 53;
    }
    set(e, t, n, r) {
        return U(bn(e, n, r), r);
    }
    incompatibleTokens = [
        `y`,
        `R`,
        `u`,
        `q`,
        `Q`,
        `M`,
        `L`,
        `I`,
        `d`,
        `D`,
        `i`,
        `t`,
        `T`,
    ];
};
function Sn(e, t, n) {
    let r = V(e, n?.in),
        i = _t(r, n) - t;
    return (r.setDate(r.getDate() - i * 7), r);
}
var Cn = class extends K {
        priority = 100;
        parse(e, t, n) {
            switch (t) {
                case `I`:
                    return Y(q.week, e);
                case `Io`:
                    return n.ordinalNumber(e, { unit: `week` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 1 && t <= 53;
        }
        set(e, t, n) {
            return W(Sn(e, n));
        }
        incompatibleTokens = [
            `y`,
            `Y`,
            `u`,
            `q`,
            `Q`,
            `M`,
            `L`,
            `w`,
            `d`,
            `D`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    wn = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    Tn = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    En = class extends K {
        priority = 90;
        subPriority = 1;
        parse(e, t, n) {
            switch (t) {
                case `d`:
                    return Y(q.date, e);
                case `do`:
                    return n.ordinalNumber(e, { unit: `date` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            let n = dn(e.getFullYear()),
                r = e.getMonth();
            return n ? t >= 1 && t <= Tn[r] : t >= 1 && t <= wn[r];
        }
        set(e, t, n) {
            return (e.setDate(n), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `Y`,
            `R`,
            `q`,
            `Q`,
            `w`,
            `I`,
            `D`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    Dn = class extends K {
        priority = 90;
        subpriority = 1;
        parse(e, t, n) {
            switch (t) {
                case `D`:
                case `DD`:
                    return Y(q.dayOfYear, e);
                case `Do`:
                    return n.ordinalNumber(e, { unit: `date` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return dn(e.getFullYear())
                ? t >= 1 && t <= 366
                : t >= 1 && t <= 365;
        }
        set(e, t, n) {
            return (e.setMonth(0, n), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `Y`,
            `R`,
            `q`,
            `Q`,
            `M`,
            `L`,
            `w`,
            `I`,
            `d`,
            `E`,
            `i`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    };
function On(e, t, n) {
    let r = H(),
        i =
            n?.weekStartsOn ??
            n?.locale?.options?.weekStartsOn ??
            r.weekStartsOn ??
            r.locale?.options?.weekStartsOn ??
            0,
        a = V(e, n?.in),
        o = a.getDay(),
        s = ((t % 7) + 7) % 7,
        c = 7 - i;
    return je(
        a,
        t < 0 || t > 6 ? t - ((o + c) % 7) : ((s + c) % 7) - ((o + c) % 7),
        n,
    );
}
var kn = class extends K {
        priority = 90;
        parse(e, t, n) {
            switch (t) {
                case `E`:
                case `EE`:
                case `EEE`:
                    return (
                        n.day(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.day(e, { width: `short`, context: `formatting` }) ||
                        n.day(e, { width: `narrow`, context: `formatting` })
                    );
                case `EEEEE`:
                    return n.day(e, { width: `narrow`, context: `formatting` });
                case `EEEEEE`:
                    return (
                        n.day(e, { width: `short`, context: `formatting` }) ||
                        n.day(e, { width: `narrow`, context: `formatting` })
                    );
                default:
                    return (
                        n.day(e, { width: `wide`, context: `formatting` }) ||
                        n.day(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.day(e, { width: `short`, context: `formatting` }) ||
                        n.day(e, { width: `narrow`, context: `formatting` })
                    );
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 6;
        }
        set(e, t, n, r) {
            return ((e = On(e, n, r)), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [`D`, `i`, `e`, `c`, `t`, `T`];
    },
    An = class extends K {
        priority = 90;
        parse(e, t, n, r) {
            let i = (e) => {
                let t = Math.floor((e - 1) / 7) * 7;
                return ((e + r.weekStartsOn + 6) % 7) + t;
            };
            switch (t) {
                case `e`:
                case `ee`:
                    return J(X(t.length, e), i);
                case `eo`:
                    return J(n.ordinalNumber(e, { unit: `day` }), i);
                case `eee`:
                    return (
                        n.day(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.day(e, { width: `short`, context: `formatting` }) ||
                        n.day(e, { width: `narrow`, context: `formatting` })
                    );
                case `eeeee`:
                    return n.day(e, { width: `narrow`, context: `formatting` });
                case `eeeeee`:
                    return (
                        n.day(e, { width: `short`, context: `formatting` }) ||
                        n.day(e, { width: `narrow`, context: `formatting` })
                    );
                default:
                    return (
                        n.day(e, { width: `wide`, context: `formatting` }) ||
                        n.day(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.day(e, { width: `short`, context: `formatting` }) ||
                        n.day(e, { width: `narrow`, context: `formatting` })
                    );
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 6;
        }
        set(e, t, n, r) {
            return ((e = On(e, n, r)), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `y`,
            `R`,
            `u`,
            `q`,
            `Q`,
            `M`,
            `L`,
            `I`,
            `d`,
            `D`,
            `E`,
            `i`,
            `c`,
            `t`,
            `T`,
        ];
    },
    jn = class extends K {
        priority = 90;
        parse(e, t, n, r) {
            let i = (e) => {
                let t = Math.floor((e - 1) / 7) * 7;
                return ((e + r.weekStartsOn + 6) % 7) + t;
            };
            switch (t) {
                case `c`:
                case `cc`:
                    return J(X(t.length, e), i);
                case `co`:
                    return J(n.ordinalNumber(e, { unit: `day` }), i);
                case `ccc`:
                    return (
                        n.day(e, {
                            width: `abbreviated`,
                            context: `standalone`,
                        }) ||
                        n.day(e, { width: `short`, context: `standalone` }) ||
                        n.day(e, { width: `narrow`, context: `standalone` })
                    );
                case `ccccc`:
                    return n.day(e, { width: `narrow`, context: `standalone` });
                case `cccccc`:
                    return (
                        n.day(e, { width: `short`, context: `standalone` }) ||
                        n.day(e, { width: `narrow`, context: `standalone` })
                    );
                default:
                    return (
                        n.day(e, { width: `wide`, context: `standalone` }) ||
                        n.day(e, {
                            width: `abbreviated`,
                            context: `standalone`,
                        }) ||
                        n.day(e, { width: `short`, context: `standalone` }) ||
                        n.day(e, { width: `narrow`, context: `standalone` })
                    );
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 6;
        }
        set(e, t, n, r) {
            return ((e = On(e, n, r)), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `y`,
            `R`,
            `u`,
            `q`,
            `Q`,
            `M`,
            `L`,
            `I`,
            `d`,
            `D`,
            `E`,
            `i`,
            `e`,
            `t`,
            `T`,
        ];
    };
function Mn(e, t, n) {
    let r = V(e, n?.in);
    return je(r, t - Kt(r, n), n);
}
var Nn = class extends K {
        priority = 90;
        parse(e, t, n) {
            let r = (e) => (e === 0 ? 7 : e);
            switch (t) {
                case `i`:
                case `ii`:
                    return X(t.length, e);
                case `io`:
                    return n.ordinalNumber(e, { unit: `day` });
                case `iii`:
                    return J(
                        n.day(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                            n.day(e, {
                                width: `short`,
                                context: `formatting`,
                            }) ||
                            n.day(e, {
                                width: `narrow`,
                                context: `formatting`,
                            }),
                        r,
                    );
                case `iiiii`:
                    return J(
                        n.day(e, { width: `narrow`, context: `formatting` }),
                        r,
                    );
                case `iiiiii`:
                    return J(
                        n.day(e, { width: `short`, context: `formatting` }) ||
                            n.day(e, {
                                width: `narrow`,
                                context: `formatting`,
                            }),
                        r,
                    );
                default:
                    return J(
                        n.day(e, { width: `wide`, context: `formatting` }) ||
                            n.day(e, {
                                width: `abbreviated`,
                                context: `formatting`,
                            }) ||
                            n.day(e, {
                                width: `short`,
                                context: `formatting`,
                            }) ||
                            n.day(e, {
                                width: `narrow`,
                                context: `formatting`,
                            }),
                        r,
                    );
            }
        }
        validate(e, t) {
            return t >= 1 && t <= 7;
        }
        set(e, t, n) {
            return ((e = Mn(e, n)), e.setHours(0, 0, 0, 0), e);
        }
        incompatibleTokens = [
            `y`,
            `Y`,
            `u`,
            `q`,
            `Q`,
            `M`,
            `L`,
            `w`,
            `d`,
            `D`,
            `E`,
            `e`,
            `c`,
            `t`,
            `T`,
        ];
    },
    Pn = class extends K {
        priority = 80;
        parse(e, t, n) {
            switch (t) {
                case `a`:
                case `aa`:
                case `aaa`:
                    return (
                        n.dayPeriod(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `narrow`,
                            context: `formatting`,
                        })
                    );
                case `aaaaa`:
                    return n.dayPeriod(e, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return (
                        n.dayPeriod(e, {
                            width: `wide`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `narrow`,
                            context: `formatting`,
                        })
                    );
            }
        }
        set(e, t, n) {
            return (e.setHours(ln(n), 0, 0, 0), e);
        }
        incompatibleTokens = [`b`, `B`, `H`, `k`, `t`, `T`];
    },
    Fn = class extends K {
        priority = 80;
        parse(e, t, n) {
            switch (t) {
                case `b`:
                case `bb`:
                case `bbb`:
                    return (
                        n.dayPeriod(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `narrow`,
                            context: `formatting`,
                        })
                    );
                case `bbbbb`:
                    return n.dayPeriod(e, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return (
                        n.dayPeriod(e, {
                            width: `wide`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `narrow`,
                            context: `formatting`,
                        })
                    );
            }
        }
        set(e, t, n) {
            return (e.setHours(ln(n), 0, 0, 0), e);
        }
        incompatibleTokens = [`a`, `B`, `H`, `k`, `t`, `T`];
    },
    In = class extends K {
        priority = 80;
        parse(e, t, n) {
            switch (t) {
                case `B`:
                case `BB`:
                case `BBB`:
                    return (
                        n.dayPeriod(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `narrow`,
                            context: `formatting`,
                        })
                    );
                case `BBBBB`:
                    return n.dayPeriod(e, {
                        width: `narrow`,
                        context: `formatting`,
                    });
                default:
                    return (
                        n.dayPeriod(e, {
                            width: `wide`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `abbreviated`,
                            context: `formatting`,
                        }) ||
                        n.dayPeriod(e, {
                            width: `narrow`,
                            context: `formatting`,
                        })
                    );
            }
        }
        set(e, t, n) {
            return (e.setHours(ln(n), 0, 0, 0), e);
        }
        incompatibleTokens = [`a`, `b`, `t`, `T`];
    },
    Ln = class extends K {
        priority = 70;
        parse(e, t, n) {
            switch (t) {
                case `h`:
                    return Y(q.hour12h, e);
                case `ho`:
                    return n.ordinalNumber(e, { unit: `hour` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 1 && t <= 12;
        }
        set(e, t, n) {
            let r = e.getHours() >= 12;
            return (
                r && n < 12
                    ? e.setHours(n + 12, 0, 0, 0)
                    : !r && n === 12
                      ? e.setHours(0, 0, 0, 0)
                      : e.setHours(n, 0, 0, 0),
                e
            );
        }
        incompatibleTokens = [`H`, `K`, `k`, `t`, `T`];
    },
    Rn = class extends K {
        priority = 70;
        parse(e, t, n) {
            switch (t) {
                case `H`:
                    return Y(q.hour23h, e);
                case `Ho`:
                    return n.ordinalNumber(e, { unit: `hour` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 23;
        }
        set(e, t, n) {
            return (e.setHours(n, 0, 0, 0), e);
        }
        incompatibleTokens = [`a`, `b`, `h`, `K`, `k`, `t`, `T`];
    },
    zn = class extends K {
        priority = 70;
        parse(e, t, n) {
            switch (t) {
                case `K`:
                    return Y(q.hour11h, e);
                case `Ko`:
                    return n.ordinalNumber(e, { unit: `hour` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 11;
        }
        set(e, t, n) {
            return (
                e.getHours() >= 12 && n < 12
                    ? e.setHours(n + 12, 0, 0, 0)
                    : e.setHours(n, 0, 0, 0),
                e
            );
        }
        incompatibleTokens = [`h`, `H`, `k`, `t`, `T`];
    },
    Bn = class extends K {
        priority = 70;
        parse(e, t, n) {
            switch (t) {
                case `k`:
                    return Y(q.hour24h, e);
                case `ko`:
                    return n.ordinalNumber(e, { unit: `hour` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 1 && t <= 24;
        }
        set(e, t, n) {
            let r = n <= 24 ? n % 24 : n;
            return (e.setHours(r, 0, 0, 0), e);
        }
        incompatibleTokens = [`a`, `b`, `h`, `H`, `K`, `t`, `T`];
    },
    Vn = class extends K {
        priority = 60;
        parse(e, t, n) {
            switch (t) {
                case `m`:
                    return Y(q.minute, e);
                case `mo`:
                    return n.ordinalNumber(e, { unit: `minute` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 59;
        }
        set(e, t, n) {
            return (e.setMinutes(n, 0, 0), e);
        }
        incompatibleTokens = [`t`, `T`];
    },
    Hn = class extends K {
        priority = 50;
        parse(e, t, n) {
            switch (t) {
                case `s`:
                    return Y(q.second, e);
                case `so`:
                    return n.ordinalNumber(e, { unit: `second` });
                default:
                    return X(t.length, e);
            }
        }
        validate(e, t) {
            return t >= 0 && t <= 59;
        }
        set(e, t, n) {
            return (e.setSeconds(n, 0), e);
        }
        incompatibleTokens = [`t`, `T`];
    },
    Un = class extends K {
        priority = 30;
        parse(e, t) {
            return J(X(t.length, e), (e) =>
                Math.trunc(e * 10 ** (-t.length + 3)),
            );
        }
        set(e, t, n) {
            return (e.setMilliseconds(n), e);
        }
        incompatibleTokens = [`t`, `T`];
    },
    Wn = class extends K {
        priority = 10;
        parse(e, t) {
            switch (t) {
                case `X`:
                    return on(an.basicOptionalMinutes, e);
                case `XX`:
                    return on(an.basic, e);
                case `XXXX`:
                    return on(an.basicOptionalSeconds, e);
                case `XXXXX`:
                    return on(an.extendedOptionalSeconds, e);
                default:
                    return on(an.extended, e);
            }
        }
        set(e, t, n) {
            return t.timestampIsSet ? e : B(e, e.getTime() - Fe(e) - n);
        }
        incompatibleTokens = [`t`, `T`, `x`];
    },
    Gn = class extends K {
        priority = 10;
        parse(e, t) {
            switch (t) {
                case `x`:
                    return on(an.basicOptionalMinutes, e);
                case `xx`:
                    return on(an.basic, e);
                case `xxxx`:
                    return on(an.basicOptionalSeconds, e);
                case `xxxxx`:
                    return on(an.extendedOptionalSeconds, e);
                default:
                    return on(an.extended, e);
            }
        }
        set(e, t, n) {
            return t.timestampIsSet ? e : B(e, e.getTime() - Fe(e) - n);
        }
        incompatibleTokens = [`t`, `T`, `X`];
    },
    Kn = class extends K {
        priority = 40;
        parse(e) {
            return sn(e);
        }
        set(e, t, n) {
            return [B(e, n * 1e3), { timestampIsSet: !0 }];
        }
        incompatibleTokens = `*`;
    },
    qn = class extends K {
        priority = 20;
        parse(e) {
            return sn(e);
        }
        set(e, t, n) {
            return [B(e, n), { timestampIsSet: !0 }];
        }
        incompatibleTokens = `*`;
    },
    Jn = {
        G: new rn(),
        y: new fn(),
        Y: new pn(),
        R: new mn(),
        u: new hn(),
        Q: new gn(),
        q: new _n(),
        M: new vn(),
        L: new yn(),
        w: new xn(),
        I: new Cn(),
        d: new En(),
        D: new Dn(),
        E: new kn(),
        e: new An(),
        c: new jn(),
        i: new Nn(),
        a: new Pn(),
        b: new Fn(),
        B: new In(),
        h: new Ln(),
        H: new Rn(),
        K: new zn(),
        k: new Bn(),
        m: new Vn(),
        s: new Hn(),
        S: new Un(),
        X: new Wn(),
        x: new Gn(),
        t: new Kn(),
        T: new qn(),
    },
    Yn = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    Xn = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    Zn = /^'([^]*?)'?$/,
    Qn = /''/g,
    $n = /\S/,
    er = /[a-zA-Z]/;
function tr(e, t, n, r) {
    let i = () => B(r?.in || n, NaN),
        a = Gt(),
        o = r?.locale ?? a.locale ?? ht,
        s =
            r?.firstWeekContainsDate ??
            r?.locale?.options?.firstWeekContainsDate ??
            a.firstWeekContainsDate ??
            a.locale?.options?.firstWeekContainsDate ??
            1,
        c =
            r?.weekStartsOn ??
            r?.locale?.options?.weekStartsOn ??
            a.weekStartsOn ??
            a.locale?.options?.weekStartsOn ??
            0;
    if (!t) return e ? i() : V(n, r?.in);
    let l = { firstWeekContainsDate: s, weekStartsOn: c, locale: o },
        u = [new nn(r?.in, n)],
        d = t
            .match(Xn)
            .map((e) => {
                let t = e[0];
                if (t in kt) {
                    let n = kt[t];
                    return n(e, o.formatLong);
                }
                return e;
            })
            .join(``)
            .match(Yn),
        f = [];
    for (let n of d) {
        (!r?.useAdditionalWeekYearTokens && Pt(n) && Ft(n, t, e),
            !r?.useAdditionalDayOfYearTokens && Nt(n) && Ft(n, t, e));
        let a = n[0],
            s = Jn[a];
        if (s) {
            let { incompatibleTokens: t } = s;
            if (Array.isArray(t)) {
                let e = f.find((e) => t.includes(e.token) || e.token === a);
                if (e)
                    throw RangeError(
                        `The format string mustn't contain \`${e.fullToken}\` and \`${n}\` at the same time`,
                    );
            } else if (s.incompatibleTokens === `*` && f.length > 0)
                throw RangeError(
                    `The format string mustn't contain \`${n}\` and any other token at the same time`,
                );
            f.push({ token: a, fullToken: n });
            let r = s.run(e, n, o.match, l);
            if (!r) return i();
            (u.push(r.setter), (e = r.rest));
        } else {
            if (a.match(er))
                throw RangeError(
                    'Format string contains an unescaped latin alphabet character `' +
                        a +
                        '`',
                );
            if (
                (n === `''` ? (n = `'`) : a === `'` && (n = nr(n)),
                e.indexOf(n) === 0)
            )
                e = e.slice(n.length);
            else return i();
        }
    }
    if (e.length > 0 && $n.test(e)) return i();
    let p = u
            .map((e) => e.priority)
            .sort((e, t) => t - e)
            .filter((e, t, n) => n.indexOf(e) === t)
            .map((e) =>
                u
                    .filter((t) => t.priority === e)
                    .sort((e, t) => t.subPriority - e.subPriority),
            )
            .map((e) => e[0]),
        m = V(n, r?.in);
    if (isNaN(+m)) return i();
    let h = {};
    for (let e of p) {
        if (!e.validate(m, l)) return i();
        let t = e.set(m, h, l);
        Array.isArray(t) ? ((m = t[0]), Object.assign(h, t[1])) : (m = t);
    }
    return m;
}
function nr(e) {
    return e.match(Zn)[1].replace(Qn, `'`);
}
function rr(e, t, n) {
    let [r, i] = Ie(n?.in, e, t);
    return r.getFullYear() === i.getFullYear() && r.getMonth() === i.getMonth();
}
function ir(e, t, n) {
    let [r, i] = Ie(n?.in, e, t);
    return r.getFullYear() === i.getFullYear();
}
function ar(e, t) {
    let n = () => B(t?.in, NaN),
        r = t?.additionalDigits ?? 2,
        i = ur(e),
        a;
    if (i.date) {
        let e = dr(i.date, r);
        a = fr(e.restDateString, e.year);
    }
    if (!a || isNaN(+a)) return n();
    let o = +a,
        s = 0,
        c;
    if (i.time && ((s = mr(i.time)), isNaN(s))) return n();
    if (i.timezone) {
        if (((c = gr(i.timezone)), isNaN(c))) return n();
    } else {
        let e = new Date(o + s),
            n = V(0, t?.in);
        return (
            n.setFullYear(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()),
            n.setHours(
                e.getUTCHours(),
                e.getUTCMinutes(),
                e.getUTCSeconds(),
                e.getUTCMilliseconds(),
            ),
            n
        );
    }
    return V(o + s + c, t?.in);
}
var or = {
        dateTimeDelimiter: /[T ]/,
        timeZoneDelimiter: /[Z ]/i,
        timezone: /([Z+-].*)$/,
    },
    sr = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,
    cr =
        /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,
    lr = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function ur(e) {
    let t = {},
        n = e.split(or.dateTimeDelimiter),
        r;
    if (n.length > 2) return t;
    if (
        (/:/.test(n[0])
            ? (r = n[0])
            : ((t.date = n[0]),
              (r = n[1]),
              or.timeZoneDelimiter.test(t.date) &&
                  ((t.date = e.split(or.timeZoneDelimiter)[0]),
                  (r = e.substr(t.date.length, e.length)))),
        r)
    ) {
        let e = or.timezone.exec(r);
        e
            ? ((t.time = r.replace(e[1], ``)), (t.timezone = e[1]))
            : (t.time = r);
    }
    return t;
}
function dr(e, t) {
    let n = RegExp(
            `^(?:(\\d{4}|[+-]\\d{` +
                (4 + t) +
                `})|(\\d{2}|[+-]\\d{` +
                (2 + t) +
                `})$)`,
        ),
        r = e.match(n);
    if (!r) return { year: NaN, restDateString: `` };
    let i = r[1] ? parseInt(r[1]) : null,
        a = r[2] ? parseInt(r[2]) : null;
    return {
        year: a === null ? i : a * 100,
        restDateString: e.slice((r[1] || r[2]).length),
    };
}
function fr(e, t) {
    if (t === null) return new Date(NaN);
    let n = e.match(sr);
    if (!n) return new Date(NaN);
    let r = !!n[4],
        i = pr(n[1]),
        a = pr(n[2]) - 1,
        o = pr(n[3]),
        s = pr(n[4]),
        c = pr(n[5]) - 1;
    if (r) return Sr(t, s, c) ? _r(t, s, c) : new Date(NaN);
    {
        let e = new Date(0);
        return !br(t, a, o) || !xr(t, i)
            ? new Date(NaN)
            : (e.setUTCFullYear(t, a, Math.max(i, o)), e);
    }
}
function pr(e) {
    return e ? parseInt(e) : 1;
}
function mr(e) {
    let t = e.match(cr);
    if (!t) return NaN;
    let n = hr(t[1]),
        r = hr(t[2]),
        i = hr(t[3]);
    return Cr(n, r, i) ? n * Oe + r * De + i * 1e3 : NaN;
}
function hr(e) {
    return (e && parseFloat(e.replace(`,`, `.`))) || 0;
}
function gr(e) {
    if (e === `Z`) return 0;
    let t = e.match(lr);
    if (!t) return 0;
    let n = t[1] === `+` ? -1 : 1,
        r = parseInt(t[2]),
        i = (t[3] && parseInt(t[3])) || 0;
    return wr(r, i) ? n * (r * Oe + i * De) : NaN;
}
function _r(e, t, n) {
    let r = new Date(0);
    r.setUTCFullYear(e, 0, 4);
    let i = r.getUTCDay() || 7,
        a = (t - 1) * 7 + n + 1 - i;
    return (r.setUTCDate(r.getUTCDate() + a), r);
}
var vr = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function yr(e) {
    return e % 400 == 0 || (e % 4 == 0 && e % 100 != 0);
}
function br(e, t, n) {
    return t >= 0 && t <= 11 && n >= 1 && n <= (vr[t] || (yr(e) ? 29 : 28));
}
function xr(e, t) {
    return t >= 1 && t <= (yr(e) ? 366 : 365);
}
function Sr(e, t, n) {
    return t >= 1 && t <= 53 && n >= 0 && n <= 6;
}
function Cr(e, t, n) {
    return e === 24
        ? t === 0 && n === 0
        : n >= 0 && n < 60 && t >= 0 && t < 60 && e >= 0 && e < 25;
}
function wr(e, t) {
    return t >= 0 && t <= 59;
}
function Tr(e, t, n) {
    let r = V(e, n?.in),
        i = r.getFullYear(),
        a = r.getDate(),
        o = B(n?.in || e, 0);
    (o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0));
    let s = Wt(o);
    return (r.setMonth(t, Math.min(a, s)), r);
}
function Er(e, t, n) {
    let r = V(e, n?.in);
    return isNaN(+r) ? B(n?.in || e, NaN) : (r.setFullYear(t), r);
}
function Dr(e, t, n = `long`) {
    return new Intl.DateTimeFormat(`en-US`, {
        hour: `numeric`,
        timeZone: e,
        timeZoneName: n,
    })
        .format(t)
        .split(/\s/g)
        .slice(2)
        .join(` `);
}
var Or = {},
    kr = {};
function Ar(e, t) {
    try {
        let n = (Or[e] ||= new Intl.DateTimeFormat(`en-US`, {
            timeZone: e,
            timeZoneName: `longOffset`,
        }).format)(t).split(`GMT`)[1];
        return n in kr ? kr[n] : Mr(n, n.split(`:`));
    } catch {
        if (e in kr) return kr[e];
        let t = e?.match(jr);
        return t ? Mr(e, t.slice(1)) : NaN;
    }
}
var jr = /([+-]\d\d):?(\d\d)?/;
function Mr(e, t) {
    let n = +(t[0] || 0),
        r = +(t[1] || 0),
        i = (t[2] || 0) / 60;
    return (kr[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i);
}
var Nr = class e extends Date {
        constructor(...e) {
            (super(),
                e.length > 1 &&
                    typeof e[e.length - 1] == `string` &&
                    (this.timeZone = e.pop()),
                (this.internal = new Date()),
                isNaN(Ar(this.timeZone, this))
                    ? this.setTime(NaN)
                    : e.length
                      ? typeof e[0] == `number` &&
                        (e.length === 1 ||
                            (e.length === 2 && typeof e[1] != `number`))
                          ? this.setTime(e[0])
                          : typeof e[0] == `string`
                            ? this.setTime(+new Date(e[0]))
                            : e[0] instanceof Date
                              ? this.setTime(+e[0])
                              : (this.setTime(+new Date(...e)), Lr(this, e))
                      : this.setTime(Date.now()));
        }
        static tz(t, ...n) {
            return n.length ? new e(...n, t) : new e(Date.now(), t);
        }
        withTimeZone(t) {
            return new e(+this, t);
        }
        getTimezoneOffset() {
            let e = -Ar(this.timeZone, this);
            return e > 0 ? Math.floor(e) : Math.ceil(e);
        }
        setTime(e) {
            return (
                Date.prototype.setTime.apply(this, arguments), Fr(this), +this
            );
        }
        [Symbol.for(`constructDateFrom`)](t) {
            return new e(+new Date(t), this.timeZone);
        }
    },
    Pr = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
    if (!Pr.test(e)) return;
    let t = e.replace(Pr, `$1UTC`);
    Nr.prototype[t] &&
        (e.startsWith(`get`)
            ? (Nr.prototype[e] = function () {
                  return this.internal[t]();
              })
            : ((Nr.prototype[e] = function () {
                  return (
                      Date.prototype[t].apply(this.internal, arguments),
                      Ir(this),
                      +this
                  );
              }),
              (Nr.prototype[t] = function () {
                  return (
                      Date.prototype[t].apply(this, arguments), Fr(this), +this
                  );
              })));
});
function Fr(e) {
    (e.internal.setTime(+e),
        e.internal.setUTCSeconds(
            e.internal.getUTCSeconds() - Math.round(-Ar(e.timeZone, e) * 60),
        ));
}
function Ir(e) {
    (Date.prototype.setFullYear.call(
        e,
        e.internal.getUTCFullYear(),
        e.internal.getUTCMonth(),
        e.internal.getUTCDate(),
    ),
        Date.prototype.setHours.call(
            e,
            e.internal.getUTCHours(),
            e.internal.getUTCMinutes(),
            e.internal.getUTCSeconds(),
            e.internal.getUTCMilliseconds(),
        ),
        Lr(e));
}
function Lr(e, t) {
    let n = Array.isArray(t) ? Rr(t) : +e.internal,
        r = Ar(e.timeZone, e),
        i = r > 0 ? Math.floor(r) : Math.ceil(r),
        a = new Date(+e);
    a.setUTCHours(a.getUTCHours() - 1);
    let o = -new Date(+e).getTimezoneOffset(),
        s = -new Date(+a).getTimezoneOffset(),
        c = o - s,
        l = o;
    if (
        c &&
        o !== i &&
        Date.prototype.getHours.apply(e) !==
            (Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours())
    ) {
        let t = new Date(+e),
            n = o - i;
        n && t.setUTCMinutes(t.getUTCMinutes() + n);
        let r = Ar(e.timeZone, t);
        (r > 0 ? Math.floor(r) : Math.ceil(r)) === i && (l = s);
    }
    let u = l - i;
    u &&
        Date.prototype.setUTCMinutes.call(
            e,
            Date.prototype.getUTCMinutes.call(e) + u,
        );
    let d = new Date(+e);
    d.setUTCSeconds(0);
    let f = o > 0 ? d.getSeconds() : (d.getSeconds() - 60) % 60,
        p = Math.round(-(Ar(e.timeZone, e) * 60)) % 60;
    (p || f) &&
        Date.prototype.setUTCSeconds.call(
            e,
            Date.prototype.getUTCSeconds.call(e) + p + f,
        );
    let m = Ar(e.timeZone, e),
        h = m > 0 ? Math.floor(m) : Math.ceil(m),
        g = -new Date(+e).getTimezoneOffset() - h,
        _ = h !== i,
        v = g - u,
        y = h - i,
        b = n - h * 60 * 1e3,
        x = y > 0 && zr(e) - n === y * 60 * 1e3 && zr(e, b) !== n;
    if (_ && v && !x) {
        Date.prototype.setUTCMinutes.call(
            e,
            Date.prototype.getUTCMinutes.call(e) + v,
        );
        let t = Ar(e.timeZone, e),
            n = h - (t > 0 ? Math.floor(t) : Math.ceil(t));
        n &&
            v < 0 &&
            Date.prototype.setUTCMinutes.call(
                e,
                Date.prototype.getUTCMinutes.call(e) + n,
            );
    }
    Fr(e);
    let S = (t ? n : n + p * 1e3) - +e.internal;
    S && Math.abs(S) < 18e5 && (Date.prototype.setTime.call(e, +e + S), Fr(e));
}
function Rr(e) {
    return Date.UTC(
        e[0],
        e.length > 1 ? e[1] : 0,
        e.length > 2 ? e[2] : 1,
        ...e.slice(3),
    );
}
function zr(e, t) {
    let n = new Date(t ?? +e);
    return (
        n.setUTCSeconds(
            n.getUTCSeconds() - Math.round(-Ar(e.timeZone, n) * 60),
        ),
        +n
    );
}
var Br = class e extends Nr {
        static tz(t, ...n) {
            return n.length ? new e(...n, t) : new e(Date.now(), t);
        }
        toISOString() {
            let [e, t, n] = this.tzComponents(),
                r = `${e}${t}:${n}`;
            return this.internal.toISOString().slice(0, -1) + r;
        }
        toString() {
            return `${this.toDateString()} ${this.toTimeString()}`;
        }
        toDateString() {
            let [e, t, n, r] = this.internal.toUTCString().split(` `);
            return `${e?.slice(0, -1)} ${n} ${t} ${r}`;
        }
        toTimeString() {
            let e = this.internal.toUTCString().split(` `)[4],
                [t, n, r] = this.tzComponents();
            return `${e} GMT${t}${n}${r} (${Dr(this.timeZone, this)})`;
        }
        toLocaleString(e, t) {
            return Date.prototype.toLocaleString.call(this, e, {
                ...t,
                timeZone: t?.timeZone || this.timeZone,
            });
        }
        toLocaleDateString(e, t) {
            return Date.prototype.toLocaleDateString.call(this, e, {
                ...t,
                timeZone: t?.timeZone || this.timeZone,
            });
        }
        toLocaleTimeString(e, t) {
            return Date.prototype.toLocaleTimeString.call(this, e, {
                ...t,
                timeZone: t?.timeZone || this.timeZone,
            });
        }
        tzComponents() {
            let e = this.getTimezoneOffset();
            return [
                e > 0 ? `-` : `+`,
                String(Math.floor(Math.abs(e) / 60)).padStart(2, `0`),
                String(Math.abs(e) % 60).padStart(2, `0`),
            ];
        }
        withTimeZone(t) {
            return new e(+this, t);
        }
        [Symbol.for(`constructDateFrom`)](t) {
            return new e(+new Date(t), this.timeZone);
        }
    },
    Vr = 5,
    Hr = 4;
function Ur(e, t) {
    let n = t.startOfMonth(e),
        r = n.getDay() > 0 ? n.getDay() : 7,
        i = t.addDays(e, -r + 1),
        a = t.addDays(i, 34);
    return t.getMonth(e) === t.getMonth(a) ? Vr : Hr;
}
function Wr(e, t) {
    let n = t.startOfMonth(e),
        r = n.getDay();
    return r === 1
        ? n
        : r === 0
          ? t.addDays(n, -6)
          : t.addDays(n, -1 * (r - 1));
}
function Gr(e, t) {
    let n = Wr(e, t),
        r = Ur(e, t);
    return t.addDays(n, r * 7 - 1);
}
var Kr = {
        ...ht,
        labels: {
            labelDayButton: (e, t, n, r) => {
                let i;
                i =
                    r && typeof r.format == `function`
                        ? r.format.bind(r)
                        : (e, t) => Ht(e, t, { locale: ht, ...n });
                let a = i(e, `PPPP`);
                return (
                    t.today && (a = `Today, ${a}`),
                    t.selected && (a = `${a}, selected`),
                    a
                );
            },
            labelMonthDropdown: `Choose the Month`,
            labelNext: `Go to the Next Month`,
            labelPrevious: `Go to the Previous Month`,
            labelWeekNumber: (e) => `Week ${e}`,
            labelYearDropdown: `Choose the Year`,
            labelGrid: (e, t, n) => {
                let r;
                return (
                    (r =
                        n && typeof n.format == `function`
                            ? n.format.bind(n)
                            : (e, n) => Ht(e, n, { locale: ht, ...t })),
                    r(e, `LLLL yyyy`)
                );
            },
            labelGridcell: (e, t, n, r) => {
                let i;
                i =
                    r && typeof r.format == `function`
                        ? r.format.bind(r)
                        : (e, t) => Ht(e, t, { locale: ht, ...n });
                let a = i(e, `PPPP`);
                return (t?.today && (a = `Today, ${a}`), a);
            },
            labelNav: `Navigation bar`,
            labelWeekNumberHeader: `Week Number`,
            labelWeekday: (e, t, n) => {
                let r;
                return (
                    (r =
                        n && typeof n.format == `function`
                            ? n.format.bind(n)
                            : (e, n) => Ht(e, n, { locale: ht, ...t })),
                    r(e, `cccc`)
                );
            },
        },
    },
    qr = class e {
        constructor(e, t) {
            ((this.today = () =>
                this.overrides?.today
                    ? this.overrides.today()
                    : this.options.timeZone
                      ? Br.tz(this.options.timeZone)
                      : new (this.options.Date ?? Date)()),
                (this.newDate = (e, t, n) =>
                    this.overrides?.newDate
                        ? this.overrides.newDate(e, t, n)
                        : this.options.timeZone
                          ? new Br(e, t, n, this.options.timeZone)
                          : new Date(e, t, n)),
                (this.addDays = (e, t) =>
                    this.overrides?.addDays
                        ? this.overrides.addDays(e, t)
                        : je(e, t)),
                (this.addMonths = (e, t) =>
                    this.overrides?.addMonths
                        ? this.overrides.addMonths(e, t)
                        : Me(e, t)),
                (this.addWeeks = (e, t) =>
                    this.overrides?.addWeeks
                        ? this.overrides.addWeeks(e, t)
                        : Be(e, t)),
                (this.addYears = (e, t) =>
                    this.overrides?.addYears
                        ? this.overrides.addYears(e, t)
                        : Ve(e, t)),
                (this.differenceInCalendarDays = (e, t) =>
                    this.overrides?.differenceInCalendarDays
                        ? this.overrides.differenceInCalendarDays(e, t)
                        : Re(e, t)),
                (this.differenceInCalendarMonths = (e, t) =>
                    this.overrides?.differenceInCalendarMonths
                        ? this.overrides.differenceInCalendarMonths(e, t)
                        : qe(e, t)),
                (this.eachMonthOfInterval = (e) =>
                    this.overrides?.eachMonthOfInterval
                        ? this.overrides.eachMonthOfInterval(e)
                        : Xe(e)),
                (this.eachYearOfInterval = (e) => {
                    let t = this.overrides?.eachYearOfInterval
                            ? this.overrides.eachYearOfInterval(e)
                            : et(e),
                        n = new Set(t.map((e) => this.getYear(e)));
                    if (n.size === t.length) return t;
                    let r = [];
                    return (
                        n.forEach((e) => {
                            r.push(new Date(e, 0, 1));
                        }),
                        r
                    );
                }),
                (this.endOfBroadcastWeek = (e) =>
                    this.overrides?.endOfBroadcastWeek
                        ? this.overrides.endOfBroadcastWeek(e)
                        : Gr(e, this)),
                (this.endOfISOWeek = (e) =>
                    this.overrides?.endOfISOWeek
                        ? this.overrides.endOfISOWeek(e)
                        : nt(e)),
                (this.endOfMonth = (e) =>
                    this.overrides?.endOfMonth
                        ? this.overrides.endOfMonth(e)
                        : Je(e)),
                (this.endOfWeek = (e, t) =>
                    this.overrides?.endOfWeek
                        ? this.overrides.endOfWeek(e, t)
                        : tt(e, this.options)),
                (this.endOfYear = (e) =>
                    this.overrides?.endOfYear
                        ? this.overrides.endOfYear(e)
                        : Qe(e)),
                (this.format = (e, t, n) => {
                    let r = this.overrides?.format
                        ? this.overrides.format(e, t, this.options)
                        : Ht(e, t, this.options);
                    return this.options.numerals &&
                        this.options.numerals !== `latn`
                        ? this.replaceDigits(r)
                        : r;
                }),
                (this.getISOWeek = (e) =>
                    this.overrides?.getISOWeek
                        ? this.overrides.getISOWeek(e)
                        : _t(e)),
                (this.getMonth = (e, t) =>
                    this.overrides?.getMonth
                        ? this.overrides.getMonth(e, this.options)
                        : qt(e, this.options)),
                (this.getYear = (e, t) =>
                    this.overrides?.getYear
                        ? this.overrides.getYear(e, this.options)
                        : Jt(e, this.options)),
                (this.getWeek = (e, t) =>
                    this.overrides?.getWeek
                        ? this.overrides.getWeek(e, this.options)
                        : bt(e, this.options)),
                (this.isAfter = (e, t) =>
                    this.overrides?.isAfter
                        ? this.overrides.isAfter(e, t)
                        : Yt(e, t)),
                (this.isBefore = (e, t) =>
                    this.overrides?.isBefore
                        ? this.overrides.isBefore(e, t)
                        : Xt(e, t)),
                (this.isDate = (e) =>
                    this.overrides?.isDate ? this.overrides.isDate(e) : Ge(e)),
                (this.isSameDay = (e, t) =>
                    this.overrides?.isSameDay
                        ? this.overrides.isSameDay(e, t)
                        : We(e, t)),
                (this.isSameMonth = (e, t) =>
                    this.overrides?.isSameMonth
                        ? this.overrides.isSameMonth(e, t)
                        : rr(e, t)),
                (this.isSameYear = (e, t) =>
                    this.overrides?.isSameYear
                        ? this.overrides.isSameYear(e, t)
                        : ir(e, t)),
                (this.max = (e) =>
                    this.overrides?.max ? this.overrides.max(e) : He(e)),
                (this.min = (e) =>
                    this.overrides?.min ? this.overrides.min(e) : Ue(e)),
                (this.setMonth = (e, t) =>
                    this.overrides?.setMonth
                        ? this.overrides.setMonth(e, t)
                        : Tr(e, t)),
                (this.setYear = (e, t) =>
                    this.overrides?.setYear
                        ? this.overrides.setYear(e, t)
                        : Er(e, t)),
                (this.startOfBroadcastWeek = (e, t) =>
                    this.overrides?.startOfBroadcastWeek
                        ? this.overrides.startOfBroadcastWeek(e, this)
                        : Wr(e, this)),
                (this.startOfDay = (e) =>
                    this.overrides?.startOfDay
                        ? this.overrides.startOfDay(e)
                        : Le(e)),
                (this.startOfISOWeek = (e) =>
                    this.overrides?.startOfISOWeek
                        ? this.overrides.startOfISOWeek(e)
                        : W(e)),
                (this.startOfMonth = (e) =>
                    this.overrides?.startOfMonth
                        ? this.overrides.startOfMonth(e)
                        : Ze(e)),
                (this.startOfWeek = (e, t) =>
                    this.overrides?.startOfWeek
                        ? this.overrides.startOfWeek(e, this.options)
                        : U(e, this.options)),
                (this.startOfYear = (e) =>
                    this.overrides?.startOfYear
                        ? this.overrides.startOfYear(e)
                        : $e(e)),
                (this.options = { locale: Kr, ...e }),
                (this.overrides = t));
        }
        getDigitMap() {
            let { numerals: e = `latn` } = this.options,
                t = new Intl.NumberFormat(`en-US`, { numberingSystem: e }),
                n = {};
            for (let e = 0; e < 10; e++) n[e.toString()] = t.format(e);
            return n;
        }
        replaceDigits(e) {
            let t = this.getDigitMap();
            return e.replace(/\d/g, (e) => t[e] || e);
        }
        formatNumber(e) {
            return this.replaceDigits(e.toString());
        }
        getMonthYearOrder() {
            let t = this.options.locale?.code;
            return t && e.yearFirstLocales.has(t)
                ? `year-first`
                : `month-first`;
        }
        formatMonthYear(t) {
            let { locale: n, timeZone: r, numerals: i } = this.options,
                a = n?.code;
            if (a && e.yearFirstLocales.has(a))
                try {
                    return new Intl.DateTimeFormat(a, {
                        month: `long`,
                        year: `numeric`,
                        timeZone: r,
                        numberingSystem: i,
                    }).format(t);
                } catch {}
            let o =
                this.getMonthYearOrder() === `year-first` ? `y LLLL` : `LLLL y`;
            return this.format(t, o);
        }
    };
qr.yearFirstLocales = new Set([
    `eu`,
    `hu`,
    `ja`,
    `ja-Hira`,
    `ja-JP`,
    `ko`,
    `ko-KR`,
    `lt`,
    `lt-LT`,
    `lv`,
    `lv-LV`,
    `mn`,
    `mn-MN`,
    `zh`,
    `zh-CN`,
    `zh-HK`,
    `zh-TW`,
]);
var Jr = new qr(),
    Yr = class {
        constructor(e, t, n = Jr) {
            ((this.date = e),
                (this.displayMonth = t),
                (this.outside = !(!t || n.isSameMonth(e, t))),
                (this.dateLib = n),
                (this.isoDate = n.format(e, `yyyy-MM-dd`)),
                (this.displayMonthId = n.format(t, `yyyy-MM`)),
                (this.dateMonthId = n.format(e, `yyyy-MM`)));
        }
        isEqualTo(e) {
            return (
                this.dateLib.isSameDay(e.date, this.date) &&
                this.dateLib.isSameMonth(e.displayMonth, this.displayMonth)
            );
        }
    },
    Xr = class {
        constructor(e, t) {
            ((this.date = e), (this.weeks = t));
        }
    },
    Zr = class {
        constructor(e, t) {
            ((this.days = t), (this.weekNumber = e));
        }
    };
function Qr(e) {
    return j.createElement(`span`, { ...e });
}
function $r(e) {
    let { size: t = 24, orientation: n = `left`, className: r, style: i } = e;
    return j.createElement(
        `svg`,
        { className: r, style: i, width: t, height: t, viewBox: `0 0 24 24` },
        n === `up` &&
            j.createElement(`polygon`, {
                points: `6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28`,
            }),
        n === `down` &&
            j.createElement(`polygon`, {
                points: `6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72`,
            }),
        n === `left` &&
            j.createElement(`polygon`, {
                points: `16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20`,
            }),
        n === `right` &&
            j.createElement(`polygon`, {
                points: `8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20`,
            }),
    );
}
function ei(e) {
    let { day: t, modifiers: n, ...r } = e;
    return j.createElement(`td`, { ...r });
}
function ti(e) {
    let { day: t, modifiers: n, ...r } = e,
        i = j.useRef(null);
    return (
        j.useEffect(() => {
            n.focused && i.current?.focus();
        }, [n.focused]),
        j.createElement(`button`, { ref: i, ...r })
    );
}
var Z;
(function (e) {
    ((e.Root = `root`),
        (e.Chevron = `chevron`),
        (e.Day = `day`),
        (e.DayButton = `day_button`),
        (e.CaptionLabel = `caption_label`),
        (e.Dropdowns = `dropdowns`),
        (e.Dropdown = `dropdown`),
        (e.DropdownRoot = `dropdown_root`),
        (e.Footer = `footer`),
        (e.MonthGrid = `month_grid`),
        (e.MonthCaption = `month_caption`),
        (e.MonthsDropdown = `months_dropdown`),
        (e.Month = `month`),
        (e.Months = `months`),
        (e.Nav = `nav`),
        (e.NextMonthButton = `button_next`),
        (e.PreviousMonthButton = `button_previous`),
        (e.Week = `week`),
        (e.Weeks = `weeks`),
        (e.Weekday = `weekday`),
        (e.Weekdays = `weekdays`),
        (e.WeekNumber = `week_number`),
        (e.WeekNumberHeader = `week_number_header`),
        (e.YearsDropdown = `years_dropdown`));
})((Z ||= {}));
var Q;
(function (e) {
    ((e.disabled = `disabled`),
        (e.hidden = `hidden`),
        (e.outside = `outside`),
        (e.focused = `focused`),
        (e.today = `today`));
})((Q ||= {}));
var ni;
(function (e) {
    ((e.range_end = `range_end`),
        (e.range_middle = `range_middle`),
        (e.range_start = `range_start`),
        (e.selected = `selected`));
})((ni ||= {}));
var ri;
(function (e) {
    ((e.weeks_before_enter = `weeks_before_enter`),
        (e.weeks_before_exit = `weeks_before_exit`),
        (e.weeks_after_enter = `weeks_after_enter`),
        (e.weeks_after_exit = `weeks_after_exit`),
        (e.caption_after_enter = `caption_after_enter`),
        (e.caption_after_exit = `caption_after_exit`),
        (e.caption_before_enter = `caption_before_enter`),
        (e.caption_before_exit = `caption_before_exit`));
})((ri ||= {}));
var ii = (0, j.createContext)(void 0);
function ai() {
    let e = (0, j.useContext)(ii);
    if (e === void 0)
        throw Error(`useDayPicker() must be used within a custom component.`);
    return e;
}
function oi(e) {
    let { options: t, className: n, ...r } = e,
        { classNames: i, components: a, styles: o } = ai(),
        s = [i[Z.Dropdown], n].join(` `),
        c = t?.find(({ value: e }) => e === r.value);
    return j.createElement(
        `span`,
        {
            'data-disabled': r.disabled,
            className: i[Z.DropdownRoot],
            style: o?.[Z.DropdownRoot],
        },
        j.createElement(
            a.Select,
            { className: s, ...r },
            t?.map(({ value: e, label: t, disabled: n }) =>
                j.createElement(a.Option, { key: e, value: e, disabled: n }, t),
            ),
        ),
        j.createElement(
            `span`,
            {
                className: i[Z.CaptionLabel],
                style: o?.[Z.CaptionLabel],
                'aria-hidden': !0,
            },
            c?.label,
            j.createElement(a.Chevron, {
                orientation: `down`,
                size: 18,
                className: i[Z.Chevron],
                style: o?.[Z.Chevron],
            }),
        ),
    );
}
function si(e) {
    return j.createElement(`div`, { ...e });
}
function ci(e) {
    return j.createElement(`div`, { ...e });
}
function li(e) {
    let { calendarMonth: t, displayIndex: n, ...r } = e;
    return j.createElement(`div`, { ...r }, e.children);
}
function ui(e) {
    let { calendarMonth: t, displayIndex: n, ...r } = e;
    return j.createElement(`div`, { ...r });
}
function di(e) {
    return j.createElement(`table`, { ...e });
}
function fi(e) {
    return j.createElement(`div`, { ...e });
}
function pi(e) {
    let { components: t } = ai();
    return j.createElement(t.Dropdown, { ...e });
}
function mi(e) {
    let {
            onPreviousClick: t,
            onNextClick: n,
            previousMonth: r,
            nextMonth: i,
            ...a
        } = e,
        {
            components: o,
            classNames: s,
            styles: c,
            labels: { labelPrevious: l, labelNext: u },
        } = ai(),
        d = (0, j.useCallback)(
            (e) => {
                i && n?.(e);
            },
            [i, n],
        ),
        f = (0, j.useCallback)(
            (e) => {
                r && t?.(e);
            },
            [r, t],
        );
    return j.createElement(
        `nav`,
        { ...a },
        j.createElement(
            o.PreviousMonthButton,
            {
                type: `button`,
                className: s[Z.PreviousMonthButton],
                style: c?.[Z.PreviousMonthButton],
                tabIndex: r ? void 0 : -1,
                'aria-disabled': !r || void 0,
                'aria-label': l(r),
                onClick: f,
            },
            j.createElement(o.Chevron, {
                disabled: !r || void 0,
                className: s[Z.Chevron],
                style: c?.[Z.Chevron],
                orientation: `left`,
            }),
        ),
        j.createElement(
            o.NextMonthButton,
            {
                type: `button`,
                className: s[Z.NextMonthButton],
                style: c?.[Z.NextMonthButton],
                tabIndex: i ? void 0 : -1,
                'aria-disabled': !i || void 0,
                'aria-label': u(i),
                onClick: d,
            },
            j.createElement(o.Chevron, {
                disabled: !i || void 0,
                orientation: `right`,
                className: s[Z.Chevron],
                style: c?.[Z.Chevron],
            }),
        ),
    );
}
function hi(e) {
    return j.createElement(`button`, { ...e });
}
function gi(e) {
    return j.createElement(`option`, { ...e });
}
function _i(e) {
    return j.createElement(`button`, { ...e });
}
function vi(e) {
    let { rootRef: t, ...n } = e;
    return j.createElement(`div`, { ...n, ref: t });
}
function yi(e) {
    return j.createElement(`select`, { ...e });
}
function bi(e) {
    let { week: t, ...n } = e;
    return j.createElement(`tr`, { ...n });
}
function xi(e) {
    return j.createElement(`th`, { ...e });
}
function Si(e) {
    return j.createElement(
        `thead`,
        { 'aria-hidden': !0 },
        j.createElement(`tr`, { ...e }),
    );
}
function Ci(e) {
    let { week: t, ...n } = e;
    return j.createElement(`th`, { ...n });
}
function wi(e) {
    return j.createElement(`th`, { ...e });
}
function Ti(e) {
    return j.createElement(`tbody`, { ...e });
}
function Ei(e) {
    let { components: t } = ai();
    return j.createElement(t.Dropdown, { ...e });
}
var Di = e({
    CaptionLabel: () => Qr,
    Chevron: () => $r,
    Day: () => ei,
    DayButton: () => ti,
    Dropdown: () => oi,
    DropdownNav: () => si,
    Footer: () => ci,
    Month: () => li,
    MonthCaption: () => ui,
    MonthGrid: () => di,
    Months: () => fi,
    MonthsDropdown: () => pi,
    Nav: () => mi,
    NextMonthButton: () => hi,
    Option: () => gi,
    PreviousMonthButton: () => _i,
    Root: () => vi,
    Select: () => yi,
    Week: () => bi,
    WeekNumber: () => Ci,
    WeekNumberHeader: () => wi,
    Weekday: () => xi,
    Weekdays: () => Si,
    Weeks: () => Ti,
    YearsDropdown: () => Ei,
});
function Oi(e, t, n = !1, r = Jr) {
    let { from: i, to: a } = e,
        { differenceInCalendarDays: o, isSameDay: s } = r;
    return i && a
        ? (o(a, i) < 0 && ([i, a] = [a, i]), o(t, i) >= +!!n && o(a, t) >= +!!n)
        : !n && a
          ? s(a, t)
          : !n && i
            ? s(i, t)
            : !1;
}
function ki(e) {
    return !!(e && typeof e == `object` && `before` in e && `after` in e);
}
function Ai(e) {
    return !!(e && typeof e == `object` && `from` in e);
}
function ji(e) {
    return !!(e && typeof e == `object` && `after` in e);
}
function Mi(e) {
    return !!(e && typeof e == `object` && `before` in e);
}
function Ni(e) {
    return !!(e && typeof e == `object` && `dayOfWeek` in e);
}
function Pi(e, t) {
    return Array.isArray(e) && e.every(t.isDate);
}
function Fi(e, t, n = Jr) {
    let r = Array.isArray(t) ? t : [t],
        { isSameDay: i, differenceInCalendarDays: a, isAfter: o } = n;
    return r.some((t) => {
        if (typeof t == `boolean`) return t;
        if (n.isDate(t)) return i(e, t);
        if (Pi(t, n)) return t.some((t) => i(e, t));
        if (Ai(t)) return Oi(t, e, !1, n);
        if (Ni(t))
            return Array.isArray(t.dayOfWeek)
                ? t.dayOfWeek.includes(e.getDay())
                : t.dayOfWeek === e.getDay();
        if (ki(t)) {
            let n = a(t.before, e),
                r = a(t.after, e),
                i = n > 0,
                s = r < 0;
            return o(t.before, t.after) ? s && i : i || s;
        }
        return ji(t)
            ? a(e, t.after) > 0
            : Mi(t)
              ? a(t.before, e) > 0
              : typeof t == `function` && t(e);
    });
}
function Ii(e, t, n, r, i) {
    let {
            disabled: a,
            hidden: o,
            modifiers: s,
            showOutsideDays: c,
            broadcastCalendar: l,
            today: u = i.today(),
        } = t,
        {
            isSameDay: d,
            isSameMonth: f,
            startOfMonth: p,
            isBefore: m,
            endOfMonth: h,
            isAfter: g,
        } = i,
        _ = n && p(n),
        v = r && h(r),
        y = {
            [Q.focused]: [],
            [Q.outside]: [],
            [Q.disabled]: [],
            [Q.hidden]: [],
            [Q.today]: [],
        },
        b = {};
    for (let t of e) {
        let { date: e, displayMonth: n } = t,
            r = !(!n || f(e, n)),
            p = !!(_ && m(e, _)),
            h = !!(v && g(e, v)),
            x = !!(a && Fi(e, a, i)),
            S =
                !!(o && Fi(e, o, i)) ||
                p ||
                h ||
                (!l && !c && r) ||
                (l && c === !1 && r),
            ee = d(e, u);
        (r && y.outside.push(t),
            x && y.disabled.push(t),
            S && y.hidden.push(t),
            ee && y.today.push(t),
            s &&
                Object.keys(s).forEach((n) => {
                    let r = s?.[n];
                    r && Fi(e, r, i) && (b[n] ? b[n].push(t) : (b[n] = [t]));
                }));
    }
    return (e) => {
        let t = {
                [Q.focused]: !1,
                [Q.disabled]: !1,
                [Q.hidden]: !1,
                [Q.outside]: !1,
                [Q.today]: !1,
            },
            n = {};
        for (let n in y) t[n] = y[n].some((t) => t === e);
        for (let t in b) n[t] = b[t].some((t) => t === e);
        return { ...t, ...n };
    };
}
function Li(e, t, n = {}) {
    return Object.entries(e)
        .filter(([, e]) => e === !0)
        .reduce(
            (e, [r]) => (
                n[r]
                    ? e.push(n[r])
                    : t[Q[r]]
                      ? e.push(t[Q[r]])
                      : t[ni[r]] && e.push(t[ni[r]]),
                e
            ),
            [t[Z.Day]],
        );
}
function Ri(e) {
    return { ...Di, ...e };
}
function zi(e) {
    let t = {
        'data-mode': e.mode ?? void 0,
        'data-required': `required` in e ? e.required : void 0,
        'data-multiple-months':
            (e.numberOfMonths && e.numberOfMonths > 1) || void 0,
        'data-week-numbers': e.showWeekNumber || void 0,
        'data-broadcast-calendar': e.broadcastCalendar || void 0,
        'data-nav-layout': e.navLayout || void 0,
    };
    return (
        Object.entries(e).forEach(([e, n]) => {
            e.startsWith(`data-`) && (t[e] = n);
        }),
        t
    );
}
function Bi() {
    let e = {};
    for (let t in Z) e[Z[t]] = `rdp-${Z[t]}`;
    for (let t in Q) e[Q[t]] = `rdp-${Q[t]}`;
    for (let t in ni) e[ni[t]] = `rdp-${ni[t]}`;
    for (let t in ri) e[ri[t]] = `rdp-${ri[t]}`;
    return e;
}
function Vi(e, t, n) {
    return (n ?? new qr(t)).formatMonthYear(e);
}
function Hi(e, t, n) {
    return (n ?? new qr(t)).format(e, `d`);
}
function Ui(e, t = Jr) {
    return t.format(e, `LLLL`);
}
function Wi(e, t, n) {
    return (n ?? new qr(t)).format(e, `cccccc`);
}
function Gi(e, t = Jr) {
    return e < 10
        ? t.formatNumber(`0${e.toLocaleString()}`)
        : t.formatNumber(`${e.toLocaleString()}`);
}
function Ki() {
    return ``;
}
function qi(e, t = Jr) {
    return t.format(e, `yyyy`);
}
var Ji = e({
    formatCaption: () => Vi,
    formatDay: () => Hi,
    formatMonthDropdown: () => Ui,
    formatWeekNumber: () => Gi,
    formatWeekNumberHeader: () => Ki,
    formatWeekdayName: () => Wi,
    formatYearDropdown: () => qi,
});
function Yi(e) {
    return { ...Ji, ...e };
}
function Xi(e, t, n, r) {
    let i = (r ?? new qr(n)).format(e, `PPPP`);
    return (
        t.today && (i = `Today, ${i}`), t.selected && (i = `${i}, selected`), i
    );
}
function Zi(e, t, n) {
    return (n ?? new qr(t)).formatMonthYear(e);
}
function Qi(e, t, n, r) {
    let i = (r ?? new qr(n)).format(e, `PPPP`);
    return (t?.today && (i = `Today, ${i}`), i);
}
function $i(e) {
    return `Choose the Month`;
}
function ea() {
    return ``;
}
var ta = `Go to the Next Month`;
function na(e, t) {
    return ta;
}
function ra(e) {
    return `Go to the Previous Month`;
}
function ia(e, t, n) {
    return (n ?? new qr(t)).format(e, `cccc`);
}
function aa(e, t) {
    return `Week ${e}`;
}
function oa(e) {
    return `Week Number`;
}
function sa(e) {
    return `Choose the Year`;
}
var ca = e({
        labelDayButton: () => Xi,
        labelGrid: () => Zi,
        labelGridcell: () => Qi,
        labelMonthDropdown: () => $i,
        labelNav: () => ea,
        labelNext: () => na,
        labelPrevious: () => ra,
        labelWeekNumber: () => aa,
        labelWeekNumberHeader: () => oa,
        labelWeekday: () => ia,
        labelYearDropdown: () => sa,
    }),
    la = (e, t, n) => t || (n ? (typeof n == `function` ? n : (...e) => n) : e);
function ua(e, t) {
    let n = t.locale?.labels ?? {};
    return {
        ...ca,
        ...(e ?? {}),
        labelDayButton: la(Xi, e?.labelDayButton, n.labelDayButton),
        labelMonthDropdown: la($i, e?.labelMonthDropdown, n.labelMonthDropdown),
        labelNext: la(na, e?.labelNext, n.labelNext),
        labelPrevious: la(ra, e?.labelPrevious, n.labelPrevious),
        labelWeekNumber: la(aa, e?.labelWeekNumber, n.labelWeekNumber),
        labelYearDropdown: la(sa, e?.labelYearDropdown, n.labelYearDropdown),
        labelGrid: la(Zi, e?.labelGrid, n.labelGrid),
        labelGridcell: la(Qi, e?.labelGridcell, n.labelGridcell),
        labelNav: la(ea, e?.labelNav, n.labelNav),
        labelWeekNumberHeader: la(
            oa,
            e?.labelWeekNumberHeader,
            n.labelWeekNumberHeader,
        ),
        labelWeekday: la(ia, e?.labelWeekday, n.labelWeekday),
    };
}
function da(e, t, n, r, i) {
    let {
        startOfMonth: a,
        startOfYear: o,
        endOfYear: s,
        eachMonthOfInterval: c,
        getMonth: l,
    } = i;
    return c({ start: o(e), end: s(e) }).map((e) => {
        let o = r.formatMonthDropdown(e, i);
        return {
            value: l(e),
            label: o,
            disabled: (t && e < a(t)) || (n && e > a(n)) || !1,
        };
    });
}
function fa(e, t = {}, n = {}) {
    let r = { ...t?.[Z.Day] };
    return (
        Object.entries(e)
            .filter(([, e]) => e === !0)
            .forEach(([e]) => {
                r = { ...r, ...n?.[e] };
            }),
        r
    );
}
function pa(e, t, n, r) {
    let i = r ?? e.today(),
        a = n
            ? e.startOfBroadcastWeek(i, e)
            : t
              ? e.startOfISOWeek(i)
              : e.startOfWeek(i),
        o = [];
    for (let t = 0; t < 7; t++) {
        let n = e.addDays(a, t);
        o.push(n);
    }
    return o;
}
function ma(e, t, n, r, i = !1) {
    if (!e || !t) return;
    let { startOfYear: a, endOfYear: o, eachYearOfInterval: s, getYear: c } = r,
        l = s({ start: a(e), end: o(t) });
    return (
        i && l.reverse(),
        l.map((e) => {
            let t = n.formatYearDropdown(e, r);
            return { value: c(e), label: t, disabled: !1 };
        })
    );
}
function ha(e, t = {}) {
    let { weekStartsOn: n, locale: r } = t,
        i = n ?? r?.options?.weekStartsOn ?? 0,
        a = (t) => {
            let n =
                typeof t == `number` || typeof t == `string` ? new Date(t) : t;
            return new Br(
                n.getFullYear(),
                n.getMonth(),
                n.getDate(),
                12,
                0,
                0,
                e,
            );
        },
        o = (e) => {
            let t = a(e);
            return new Date(
                t.getFullYear(),
                t.getMonth(),
                t.getDate(),
                0,
                0,
                0,
                0,
            );
        };
    return {
        today: () => a(Br.tz(e)),
        newDate: (t, n, r) => new Br(t, n, r, 12, 0, 0, e),
        startOfDay: (e) => a(e),
        startOfWeek: (e, t) => {
            let n = a(e),
                r = t?.weekStartsOn ?? i,
                o = (n.getDay() - r + 7) % 7;
            return (n.setDate(n.getDate() - o), n);
        },
        startOfISOWeek: (e) => {
            let t = a(e),
                n = (t.getDay() - 1 + 7) % 7;
            return (t.setDate(t.getDate() - n), t);
        },
        startOfMonth: (e) => {
            let t = a(e);
            return (t.setDate(1), t);
        },
        startOfYear: (e) => {
            let t = a(e);
            return (t.setMonth(0, 1), t);
        },
        endOfWeek: (e, t) => {
            let n = a(e),
                r = ((((t?.weekStartsOn ?? i) + 6) % 7) - n.getDay() + 7) % 7;
            return (n.setDate(n.getDate() + r), n);
        },
        endOfISOWeek: (e) => {
            let t = a(e),
                n = (7 - t.getDay()) % 7;
            return (t.setDate(t.getDate() + n), t);
        },
        endOfMonth: (e) => {
            let t = a(e);
            return (t.setMonth(t.getMonth() + 1, 0), t);
        },
        endOfYear: (e) => {
            let t = a(e);
            return (t.setMonth(11, 31), t);
        },
        eachMonthOfInterval: (t) => {
            let n = a(t.start),
                r = a(t.end),
                i = [],
                o = new Br(n.getFullYear(), n.getMonth(), 1, 12, 0, 0, e),
                s = r.getFullYear() * 12 + r.getMonth();
            for (; o.getFullYear() * 12 + o.getMonth() <= s;)
                (i.push(new Br(o, e)), o.setMonth(o.getMonth() + 1, 1));
            return i;
        },
        addDays: (e, t) => {
            let n = a(e);
            return (n.setDate(n.getDate() + t), n);
        },
        addWeeks: (e, t) => {
            let n = a(e);
            return (n.setDate(n.getDate() + t * 7), n);
        },
        addMonths: (e, t) => {
            let n = a(e);
            return (n.setMonth(n.getMonth() + t), n);
        },
        addYears: (e, t) => {
            let n = a(e);
            return (n.setFullYear(n.getFullYear() + t), n);
        },
        eachYearOfInterval: (t) => {
            let n = a(t.start),
                r = a(t.end),
                i = [],
                o = new Br(n.getFullYear(), 0, 1, 12, 0, 0, e);
            for (; o.getFullYear() <= r.getFullYear();)
                (i.push(new Br(o, e)),
                    o.setFullYear(o.getFullYear() + 1, 0, 1));
            return i;
        },
        getWeek: (e, t) =>
            bt(o(e), {
                weekStartsOn: t?.weekStartsOn ?? i,
                firstWeekContainsDate:
                    t?.firstWeekContainsDate ??
                    r?.options?.firstWeekContainsDate ??
                    1,
            }),
        getISOWeek: (e) => _t(o(e)),
        differenceInCalendarDays: (e, t) => Re(o(e), o(t)),
        differenceInCalendarMonths: (e, t) => qe(o(e), o(t)),
    };
}
var ga = (e) => (e instanceof HTMLElement ? e : null),
    _a = (e) => [...(e.querySelectorAll(`[data-animated-month]`) ?? [])],
    va = (e) => ga(e.querySelector(`[data-animated-month]`)),
    ya = (e) => ga(e.querySelector(`[data-animated-caption]`)),
    ba = (e) => ga(e.querySelector(`[data-animated-weeks]`)),
    xa = (e) => ga(e.querySelector(`[data-animated-nav]`)),
    Sa = (e) => ga(e.querySelector(`[data-animated-weekdays]`));
function Ca(e, t, { classNames: n, months: r, focused: i, dateLib: a }) {
    let o = (0, j.useRef)(null),
        s = (0, j.useRef)(r),
        c = (0, j.useRef)(!1);
    (0, j.useLayoutEffect)(() => {
        let l = s.current;
        if (
            ((s.current = r),
            !t ||
                !e.current ||
                !(e.current instanceof HTMLElement) ||
                r.length === 0 ||
                l.length === 0 ||
                r.length !== l.length)
        )
            return;
        let u = a.isSameMonth(r[0].date, l[0].date),
            d = a.isAfter(r[0].date, l[0].date),
            f = d ? n[ri.caption_after_enter] : n[ri.caption_before_enter],
            p = d ? n[ri.weeks_after_enter] : n[ri.weeks_before_enter],
            m = o.current,
            h = e.current.cloneNode(!0);
        if (
            (h instanceof HTMLElement
                ? (_a(h).forEach((e) => {
                      if (!(e instanceof HTMLElement)) return;
                      let t = va(e);
                      t && e.contains(t) && e.removeChild(t);
                      let n = ya(e);
                      n && n.classList.remove(f);
                      let r = ba(e);
                      r && r.classList.remove(p);
                  }),
                  (o.current = h))
                : (o.current = null),
            c.current || u || i)
        )
            return;
        let g = m instanceof HTMLElement ? _a(m) : [],
            _ = _a(e.current);
        if (
            _?.every((e) => e instanceof HTMLElement) &&
            g?.every((e) => e instanceof HTMLElement)
        ) {
            c.current = !0;
            let t = [];
            e.current.style.isolation = `isolate`;
            let r = xa(e.current);
            (r && (r.style.zIndex = `1`),
                _.forEach((i, a) => {
                    let o = g[a];
                    if (!o) return;
                    ((i.style.position = `relative`),
                        (i.style.overflow = `hidden`));
                    let s = ya(i);
                    s && s.classList.add(f);
                    let l = ba(i);
                    l && l.classList.add(p);
                    let u = () => {
                        ((c.current = !1),
                            e.current && (e.current.style.isolation = ``),
                            r && (r.style.zIndex = ``),
                            s && s.classList.remove(f),
                            l && l.classList.remove(p),
                            (i.style.position = ``),
                            (i.style.overflow = ``),
                            i.contains(o) && i.removeChild(o));
                    };
                    (t.push(u),
                        (o.style.pointerEvents = `none`),
                        (o.style.position = `absolute`),
                        (o.style.overflow = `hidden`),
                        o.setAttribute(`aria-hidden`, `true`));
                    let m = Sa(o);
                    m && (m.style.opacity = `0`);
                    let h = ya(o);
                    h &&
                        (h.classList.add(
                            d
                                ? n[ri.caption_before_exit]
                                : n[ri.caption_after_exit],
                        ),
                        h.addEventListener(`animationend`, u));
                    let _ = ba(o);
                    (_ &&
                        _.classList.add(
                            d
                                ? n[ri.weeks_before_exit]
                                : n[ri.weeks_after_exit],
                        ),
                        i.insertBefore(o, i.firstChild));
                }));
        }
    });
}
function wa(e, t, n, r) {
    let i = e[0],
        a = e[e.length - 1],
        { ISOWeek: o, fixedWeeks: s, broadcastCalendar: c } = n ?? {},
        {
            addDays: l,
            differenceInCalendarDays: u,
            differenceInCalendarMonths: d,
            endOfBroadcastWeek: f,
            endOfISOWeek: p,
            endOfMonth: m,
            endOfWeek: h,
            isAfter: g,
            startOfBroadcastWeek: _,
            startOfISOWeek: v,
            startOfWeek: y,
        } = r,
        b = c ? _(i, r) : o ? v(i) : y(i),
        x = c ? f(a) : o ? p(m(a)) : h(m(a)),
        S = t && (c ? f(t) : o ? p(t) : h(t)),
        ee = u(S && g(x, S) ? S : x, b),
        C = d(a, i) + 1,
        w = [];
    for (let e = 0; e <= ee; e++) {
        let t = l(b, e);
        w.push(t);
    }
    let T = (c ? 35 : 42) * C;
    if (s && w.length < T) {
        let e = T - w.length;
        for (let t = 0; t < e; t++) {
            let e = l(w[w.length - 1], 1);
            w.push(e);
        }
    }
    return w;
}
function Ta(e) {
    let t = [];
    return e.reduce((e, n) => {
        let r = n.weeks.reduce((e, t) => e.concat(t.days.slice()), t.slice());
        return e.concat(r.slice());
    }, t.slice());
}
function Ea(e, t, n, r) {
    let { numberOfMonths: i = 1 } = n,
        a = [];
    for (let n = 0; n < i; n++) {
        let i = r.addMonths(e, n);
        if (t && i > t) break;
        a.push(i);
    }
    return a;
}
function Da(e, t, n, r) {
    let {
            month: i,
            defaultMonth: a,
            today: o = r.today(),
            numberOfMonths: s = 1,
        } = e,
        c = i || a || o,
        { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
    return (
        n && l(n, c) < s - 1 && (c = u(n, -1 * (s - 1))),
        t && l(c, t) < 0 && (c = t),
        d(c)
    );
}
function Oa(e, t, n, r) {
    let {
            addDays: i,
            endOfBroadcastWeek: a,
            endOfISOWeek: o,
            endOfMonth: s,
            endOfWeek: c,
            getISOWeek: l,
            getWeek: u,
            startOfBroadcastWeek: d,
            startOfISOWeek: f,
            startOfWeek: p,
        } = r,
        m = e.reduce((e, m) => {
            let h = n.broadcastCalendar ? d(m, r) : n.ISOWeek ? f(m) : p(m),
                g = n.broadcastCalendar ? a(m) : n.ISOWeek ? o(s(m)) : c(s(m)),
                _ = t.filter((e) => e >= h && e <= g),
                v = n.broadcastCalendar ? 35 : 42;
            if (n.fixedWeeks && _.length < v) {
                let e = t.filter((e) => {
                    let t = v - _.length;
                    return e > g && e <= i(g, t);
                });
                _.push(...e);
            }
            let y = new Xr(
                m,
                _.reduce((e, t) => {
                    let i = n.ISOWeek ? l(t) : u(t),
                        a = e.find((e) => e.weekNumber === i),
                        o = new Yr(t, m, r);
                    return (a ? a.days.push(o) : e.push(new Zr(i, [o])), e);
                }, []),
            );
            return (e.push(y), e);
        }, []);
    return n.reverseMonths ? m.reverse() : m;
}
function ka(e, t) {
    let { startMonth: n, endMonth: r } = e,
        {
            startOfYear: i,
            startOfDay: a,
            startOfMonth: o,
            endOfMonth: s,
            addYears: c,
            endOfYear: l,
            today: u,
        } = t,
        d =
            e.captionLayout === `dropdown` ||
            e.captionLayout === `dropdown-years`;
    return (
        n ? (n = o(n)) : !n && d && (n = i(c(e.today ?? u(), -100))),
        r ? (r = s(r)) : !r && d && (r = l(e.today ?? u())),
        [n && a(n), r && a(r)]
    );
}
function Aa(e, t, n, r) {
    if (n.disableNavigation) return;
    let { pagedNavigation: i, numberOfMonths: a = 1 } = n,
        { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r,
        l = i ? a : 1,
        u = o(e);
    if (!t || !(c(t, e) < a)) return s(u, l);
}
function ja(e, t, n, r) {
    if (n.disableNavigation) return;
    let { pagedNavigation: i, numberOfMonths: a } = n,
        { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r,
        l = i ? (a ?? 1) : 1,
        u = o(e);
    if (!t || !(c(u, t) <= 0)) return s(u, -l);
}
function Ma(e) {
    return e.reduce((e, t) => e.concat(t.weeks.slice()), [].slice());
}
function Na(e, t) {
    let [n, r] = (0, j.useState)(e);
    return [t === void 0 ? n : t, r];
}
function Pa(e, t) {
    let [n, r] = ka(e, t),
        { startOfMonth: i, endOfMonth: a } = t,
        o = Da(e, n, r, t),
        [s, c] = Na(o, e.month ? o : void 0);
    (0, j.useEffect)(() => {
        let i = Da(e, n, r, t);
        c(i);
    }, [e.timeZone]);
    let {
            months: l,
            weeks: u,
            days: d,
            previousMonth: f,
            nextMonth: p,
        } = (0, j.useMemo)(() => {
            let i = Ea(s, r, { numberOfMonths: e.numberOfMonths }, t),
                o = Oa(
                    i,
                    wa(
                        i,
                        e.endMonth ? a(e.endMonth) : void 0,
                        {
                            ISOWeek: e.ISOWeek,
                            fixedWeeks: e.fixedWeeks,
                            broadcastCalendar: e.broadcastCalendar,
                        },
                        t,
                    ),
                    {
                        broadcastCalendar: e.broadcastCalendar,
                        fixedWeeks: e.fixedWeeks,
                        ISOWeek: e.ISOWeek,
                        reverseMonths: e.reverseMonths,
                    },
                    t,
                );
            return {
                months: o,
                weeks: Ma(o),
                days: Ta(o),
                previousMonth: ja(s, n, e, t),
                nextMonth: Aa(s, r, e, t),
            };
        }, [
            t,
            s.getTime(),
            r?.getTime(),
            n?.getTime(),
            e.disableNavigation,
            e.broadcastCalendar,
            e.endMonth?.getTime(),
            e.fixedWeeks,
            e.ISOWeek,
            e.numberOfMonths,
            e.pagedNavigation,
            e.reverseMonths,
        ]),
        { disableNavigation: m, onMonthChange: h } = e,
        g = (e) => u.some((t) => t.days.some((t) => t.isEqualTo(e))),
        _ = (e) => {
            if (m) return;
            let t = i(e);
            (n && t < i(n) && (t = i(n)),
                r && t > i(r) && (t = i(r)),
                c(t),
                h?.(t));
        };
    return {
        months: l,
        weeks: u,
        days: d,
        navStart: n,
        navEnd: r,
        previousMonth: f,
        nextMonth: p,
        goToMonth: _,
        goToDay: (e) => {
            g(e) || _(e.date);
        },
    };
}
var Fa;
(function (e) {
    ((e[(e.Today = 0)] = `Today`),
        (e[(e.Selected = 1)] = `Selected`),
        (e[(e.LastFocused = 2)] = `LastFocused`),
        (e[(e.FocusedModifier = 3)] = `FocusedModifier`));
})((Fa ||= {}));
function Ia(e) {
    return !e[Q.disabled] && !e[Q.hidden] && !e[Q.outside];
}
function La(e, t, n, r) {
    let i,
        a = -1;
    for (let o of e) {
        let e = t(o);
        Ia(e) &&
            (e[Q.focused] && a < Fa.FocusedModifier
                ? ((i = o), (a = Fa.FocusedModifier))
                : r?.isEqualTo(o) && a < Fa.LastFocused
                  ? ((i = o), (a = Fa.LastFocused))
                  : n(o.date) && a < Fa.Selected
                    ? ((i = o), (a = Fa.Selected))
                    : e[Q.today] && a < Fa.Today && ((i = o), (a = Fa.Today)));
    }
    return ((i ||= e.find((e) => Ia(t(e)))), i);
}
function Ra(e, t, n, r, i, a, o) {
    let { ISOWeek: s, broadcastCalendar: c } = a,
        {
            addDays: l,
            addMonths: u,
            addWeeks: d,
            addYears: f,
            endOfBroadcastWeek: p,
            endOfISOWeek: m,
            endOfWeek: h,
            max: g,
            min: _,
            startOfBroadcastWeek: v,
            startOfISOWeek: y,
            startOfWeek: b,
        } = o,
        x = {
            day: l,
            week: d,
            month: u,
            year: f,
            startOfWeek: (e) => (c ? v(e, o) : s ? y(e) : b(e)),
            endOfWeek: (e) => (c ? p(e) : s ? m(e) : h(e)),
        }[e](n, t === `after` ? 1 : -1);
    return (
        t === `before` && r
            ? (x = g([r, x]))
            : t === `after` && i && (x = _([i, x])),
        x
    );
}
function za(e, t, n, r, i, a, o, s = 0) {
    if (s > 365) return;
    let c = Ra(e, t, n.date, r, i, a, o),
        l = !!(a.disabled && Fi(c, a.disabled, o)),
        u = !!(a.hidden && Fi(c, a.hidden, o)),
        d = new Yr(c, c, o);
    return !l && !u ? d : za(e, t, d, r, i, a, o, s + 1);
}
function Ba(e, t, n, r, i) {
    let { autoFocus: a } = e,
        [o, s] = (0, j.useState)(),
        c = La(t.days, n, r || (() => !1), o),
        [l, u] = (0, j.useState)(a ? c : void 0);
    return (
        (0, j.useEffect)(() => {
            l && c && (t.days.some((e) => e.isEqualTo(l)) || u(c));
        }, [t.days, l, c]),
        {
            isFocusTarget: (e) => !!c?.isEqualTo(e),
            setFocused: u,
            focused: l,
            blur: () => {
                (s(l), u(void 0));
            },
            moveFocus: (n, r) => {
                if (!l) return;
                let a = za(n, r, l, t.navStart, t.navEnd, e, i);
                a &&
                    (!e.disableNavigation ||
                        t.days.some((e) => e.isEqualTo(a))) &&
                    (t.goToDay(a), u(a));
            },
        }
    );
}
function Va(e, t) {
    let { selected: n, required: r, onSelect: i } = e,
        [a, o] = Na(n, i ? n : void 0),
        s = i ? n : a,
        { isSameDay: c } = t,
        l = (e) => s?.some((t) => c(t, e)) ?? !1,
        { min: u, max: d } = e;
    return {
        selected: s,
        select: (e, t, n) => {
            let a = [...(s ?? [])];
            if (l(e)) {
                if (s?.length === u || (r && s?.length === 1)) return;
                a = s?.filter((t) => !c(t, e));
            } else a = s?.length === d ? [e] : [...a, e];
            return (i || o(a), i?.(a, e, t, n), a);
        },
        isSelected: l,
    };
}
function Ha(e, t, n = 0, r = 0, i = !1, a = Jr) {
    let { from: o, to: s } = t || {},
        { isSameDay: c, isAfter: l, isBefore: u } = a,
        d;
    if (!o && !s) d = { from: e, to: n > 0 ? void 0 : e };
    else if (o && !s)
        d = c(o, e)
            ? n === 0
                ? { from: o, to: e }
                : i
                  ? { from: o, to: void 0 }
                  : void 0
            : u(e, o)
              ? { from: e, to: o }
              : { from: o, to: e };
    else if (o && s) {
        if (c(o, e) && c(s, e)) d = i ? { from: o, to: s } : void 0;
        else if (c(o, e)) d = { from: o, to: n > 0 ? void 0 : e };
        else if (c(s, e)) d = { from: e, to: n > 0 ? void 0 : e };
        else if (u(e, o)) d = { from: e, to: s };
        else if (l(e, o)) d = { from: o, to: e };
        else if (l(e, s)) d = { from: o, to: e };
        else throw Error(`Invalid range`);
    }
    if (d?.from && d?.to) {
        let t = a.differenceInCalendarDays(d.to, d.from);
        ((r > 0 && t > r) || (n > 1 && t < n)) && (d = { from: e, to: void 0 });
    }
    return d;
}
function Ua(e, t, n = Jr) {
    let r = Array.isArray(t) ? t : [t],
        i = e.from,
        a = n.differenceInCalendarDays(e.to, e.from),
        o = Math.min(a, 6);
    for (let e = 0; e <= o; e++) {
        if (r.includes(i.getDay())) return !0;
        i = n.addDays(i, 1);
    }
    return !1;
}
function Wa(e, t, n = Jr) {
    return (
        Oi(e, t.from, !1, n) ||
        Oi(e, t.to, !1, n) ||
        Oi(t, e.from, !1, n) ||
        Oi(t, e.to, !1, n)
    );
}
function Ga(e, t, n = Jr) {
    let r = Array.isArray(t) ? t : [t];
    if (
        r
            .filter((e) => typeof e != `function`)
            .some((t) =>
                typeof t == `boolean`
                    ? t
                    : n.isDate(t)
                      ? Oi(e, t, !1, n)
                      : Pi(t, n)
                        ? t.some((t) => Oi(e, t, !1, n))
                        : Ai(t)
                          ? t.from && t.to
                              ? Wa(e, { from: t.from, to: t.to }, n)
                              : !1
                          : Ni(t)
                            ? Ua(e, t.dayOfWeek, n)
                            : ki(t)
                              ? n.isAfter(t.before, t.after)
                                  ? Wa(
                                        e,
                                        {
                                            from: n.addDays(t.after, 1),
                                            to: n.addDays(t.before, -1),
                                        },
                                        n,
                                    )
                                  : Fi(e.from, t, n) || Fi(e.to, t, n)
                              : ji(t) || Mi(t)
                                ? Fi(e.from, t, n) || Fi(e.to, t, n)
                                : !1,
            )
    )
        return !0;
    let i = r.filter((e) => typeof e == `function`);
    if (i.length) {
        let t = e.from,
            r = n.differenceInCalendarDays(e.to, e.from);
        for (let e = 0; e <= r; e++) {
            if (i.some((e) => e(t))) return !0;
            t = n.addDays(t, 1);
        }
    }
    return !1;
}
function Ka(e, t) {
    let {
            disabled: n,
            excludeDisabled: r,
            resetOnSelect: i,
            selected: a,
            required: o,
            onSelect: s,
        } = e,
        [c, l] = Na(a, s ? a : void 0),
        u = s ? a : c;
    return {
        selected: u,
        select: (a, c, d) => {
            let { min: f, max: p } = e,
                m;
            if (a) {
                let e = u?.from,
                    n = u?.to,
                    r = !!e && !!n,
                    s = !!e && !!n && t.isSameDay(e, n) && t.isSameDay(a, e);
                m =
                    i && (r || !u?.from)
                        ? !o && s
                            ? void 0
                            : { from: a, to: void 0 }
                        : Ha(a, u, f, p, o, t);
            }
            return (
                r &&
                    n &&
                    m?.from &&
                    m.to &&
                    Ga({ from: m.from, to: m.to }, n, t) &&
                    ((m.from = a), (m.to = void 0)),
                s || l(m),
                s?.(m, a, c, d),
                m
            );
        },
        isSelected: (e) => u && Oi(u, e, !1, t),
    };
}
function qa(e, t) {
    let { selected: n, required: r, onSelect: i } = e,
        [a, o] = Na(n, i ? n : void 0),
        s = i ? n : a,
        { isSameDay: c } = t;
    return {
        selected: s,
        select: (e, t, n) => {
            let a = e;
            return (
                !r && s && s && c(e, s) && (a = void 0),
                i || o(a),
                i?.(a, e, t, n),
                a
            );
        },
        isSelected: (e) => (s ? c(s, e) : !1),
    };
}
function Ja(e, t) {
    let n = qa(e, t),
        r = Va(e, t),
        i = Ka(e, t);
    switch (e.mode) {
        case `single`:
            return n;
        case `multiple`:
            return r;
        case `range`:
            return i;
        default:
            return;
    }
}
function $(e, t) {
    return e instanceof Br && e.timeZone === t ? e : new Br(e, t);
}
function Ya(e, t, n) {
    if (!n) return $(e, t);
    let r = $(e, t),
        i = new Br(r.getFullYear(), r.getMonth(), r.getDate(), 12, 0, 0, t);
    return new Date(i.getTime());
}
function Xa(e, t, n) {
    return typeof e == `boolean` || typeof e == `function`
        ? e
        : e instanceof Date
          ? Ya(e, t, n)
          : Array.isArray(e)
            ? e.map((e) => (e instanceof Date ? Ya(e, t, n) : e))
            : Ai(e)
              ? {
                    ...e,
                    from: e.from ? $(e.from, t) : e.from,
                    to: e.to ? $(e.to, t) : e.to,
                }
              : ki(e)
                ? { before: Ya(e.before, t, n), after: Ya(e.after, t, n) }
                : ji(e)
                  ? { after: Ya(e.after, t, n) }
                  : Mi(e)
                    ? { before: Ya(e.before, t, n) }
                    : e;
}
function Za(e, t, n) {
    return e && (Array.isArray(e) ? e.map((e) => Xa(e, t, n)) : Xa(e, t, n));
}
function Qa(e) {
    let t = e,
        n = t.timeZone;
    if (
        n &&
        ((t = { ...e, timeZone: n }),
        t.today && (t.today = $(t.today, n)),
        t.month && (t.month = $(t.month, n)),
        t.defaultMonth && (t.defaultMonth = $(t.defaultMonth, n)),
        t.startMonth && (t.startMonth = $(t.startMonth, n)),
        t.endMonth && (t.endMonth = $(t.endMonth, n)),
        t.mode === `single` && t.selected
            ? (t.selected = $(t.selected, n))
            : t.mode === `multiple` && t.selected
              ? (t.selected = t.selected?.map((e) => $(e, n)))
              : t.mode === `range` &&
                t.selected &&
                (t.selected = {
                    from: t.selected.from
                        ? $(t.selected.from, n)
                        : t.selected.from,
                    to: t.selected.to ? $(t.selected.to, n) : t.selected.to,
                }),
        t.disabled !== void 0 && (t.disabled = Za(t.disabled, n)),
        t.hidden !== void 0 && (t.hidden = Za(t.hidden, n)),
        t.modifiers)
    ) {
        let e = {};
        (Object.keys(t.modifiers).forEach((r) => {
            e[r] = Za(t.modifiers?.[r], n);
        }),
            (t.modifiers = e));
    }
    let {
        components: r,
        formatters: i,
        labels: a,
        dateLib: o,
        locale: s,
        classNames: c,
    } = (0, j.useMemo)(() => {
        let e = { ...Kr, ...t.locale },
            n = t.broadcastCalendar ? 1 : t.weekStartsOn,
            r =
                t.noonSafe && t.timeZone
                    ? ha(t.timeZone, { weekStartsOn: n, locale: e })
                    : void 0,
            i = t.dateLib && r ? { ...r, ...t.dateLib } : (t.dateLib ?? r),
            a = new qr(
                {
                    locale: e,
                    weekStartsOn: n,
                    firstWeekContainsDate: t.firstWeekContainsDate,
                    useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
                    useAdditionalDayOfYearTokens:
                        t.useAdditionalDayOfYearTokens,
                    timeZone: t.timeZone,
                    numerals: t.numerals,
                },
                i,
            );
        return {
            dateLib: a,
            components: Ri(t.components),
            formatters: Yi(t.formatters),
            labels: ua(t.labels, a.options),
            locale: e,
            classNames: { ...Bi(), ...t.classNames },
        };
    }, [
        t.locale,
        t.broadcastCalendar,
        t.weekStartsOn,
        t.firstWeekContainsDate,
        t.useAdditionalWeekYearTokens,
        t.useAdditionalDayOfYearTokens,
        t.timeZone,
        t.numerals,
        t.dateLib,
        t.noonSafe,
        t.components,
        t.formatters,
        t.labels,
        t.classNames,
    ]);
    t.today || (t = { ...t, today: o.today() });
    let {
            captionLayout: l,
            mode: u,
            navLayout: d,
            numberOfMonths: f = 1,
            onDayBlur: p,
            onDayClick: m,
            onDayFocus: h,
            onDayKeyDown: g,
            onDayMouseEnter: _,
            onDayMouseLeave: v,
            onNextClick: y,
            onPrevClick: b,
            showWeekNumber: x,
            styles: S,
        } = t,
        {
            formatCaption: ee,
            formatDay: C,
            formatMonthDropdown: w,
            formatWeekNumber: T,
            formatWeekNumberHeader: te,
            formatWeekdayName: ne,
            formatYearDropdown: re,
        } = i,
        ie = Pa(t, o),
        {
            days: ae,
            months: oe,
            navStart: E,
            navEnd: se,
            previousMonth: D,
            nextMonth: O,
            goToMonth: k,
        } = ie,
        ce = Ii(ae, t, E, se, o),
        { isSelected: A, select: M, selected: le } = Ja(t, o) ?? {},
        {
            blur: N,
            focused: ue,
            isFocusTarget: P,
            moveFocus: F,
            setFocused: I,
        } = Ba(t, ie, ce, A ?? (() => !1), o),
        {
            labelDayButton: de,
            labelGridcell: L,
            labelGrid: fe,
            labelMonthDropdown: pe,
            labelNav: R,
            labelPrevious: me,
            labelNext: he,
            labelWeekday: ge,
            labelWeekNumber: _e,
            labelWeekNumberHeader: ve,
            labelYearDropdown: ye,
        } = a,
        be = (0, j.useMemo)(
            () => pa(o, t.ISOWeek, t.broadcastCalendar, t.today),
            [o, t.ISOWeek, t.broadcastCalendar, t.today],
        ),
        xe = u !== void 0 || m !== void 0,
        Se = (0, j.useCallback)(() => {
            D && (k(D), b?.(D));
        }, [D, k, b]),
        Ce = (0, j.useCallback)(() => {
            O && (k(O), y?.(O));
        }, [k, O, y]),
        z = (0, j.useCallback)(
            (e, t) => (n) => {
                (n.preventDefault(),
                    n.stopPropagation(),
                    I(e),
                    t.disabled || (M?.(e.date, t, n), m?.(e.date, t, n)));
            },
            [M, m, I],
        ),
        we = (0, j.useCallback)(
            (e, t) => (n) => {
                (I(e), h?.(e.date, t, n));
            },
            [h, I],
        ),
        Te = (0, j.useCallback)(
            (e, t) => (n) => {
                (N(), p?.(e.date, t, n));
            },
            [N, p],
        ),
        Ee = (0, j.useCallback)(
            (e, n) => (r) => {
                let i = {
                    ArrowLeft: [
                        r.shiftKey ? `month` : `day`,
                        t.dir === `rtl` ? `after` : `before`,
                    ],
                    ArrowRight: [
                        r.shiftKey ? `month` : `day`,
                        t.dir === `rtl` ? `before` : `after`,
                    ],
                    ArrowDown: [r.shiftKey ? `year` : `week`, `after`],
                    ArrowUp: [r.shiftKey ? `year` : `week`, `before`],
                    PageUp: [r.shiftKey ? `year` : `month`, `before`],
                    PageDown: [r.shiftKey ? `year` : `month`, `after`],
                    Home: [`startOfWeek`, `before`],
                    End: [`endOfWeek`, `after`],
                };
                if (i[r.key]) {
                    (r.preventDefault(), r.stopPropagation());
                    let [e, t] = i[r.key];
                    F(e, t);
                }
                g?.(e.date, n, r);
            },
            [F, g, t.dir],
        ),
        De = (0, j.useCallback)(
            (e, t) => (n) => {
                _?.(e.date, t, n);
            },
            [_],
        ),
        Oe = (0, j.useCallback)(
            (e, t) => (n) => {
                v?.(e.date, t, n);
            },
            [v],
        ),
        ke = (0, j.useCallback)(
            (e, t) => (n) => {
                let r = Number(n.target.value),
                    i = o.setMonth(o.startOfMonth(e), r);
                k(o.addMonths(i, -t));
            },
            [o, k],
        ),
        Ae = (0, j.useCallback)(
            (e, t) => (n) => {
                let r = Number(n.target.value),
                    i = o.setYear(o.startOfMonth(e), r);
                k(o.addMonths(i, -t));
            },
            [o, k],
        ),
        { className: B, style: V } = (0, j.useMemo)(
            () => ({
                className: [c[Z.Root], t.className].filter(Boolean).join(` `),
                style: { ...S?.[Z.Root], ...t.style },
            }),
            [c, t.className, t.style, S],
        ),
        je = zi(t),
        Me = (e) => {
            let t = S?.[Z.Dropdown],
                n = S?.[e];
            if (t || n) return { ...t, ...n };
        },
        Ne = (0, j.useRef)(null);
    Ca(Ne, !!t.animate, { classNames: c, months: oe, focused: ue, dateLib: o });
    let H = {
        dayPickerProps: t,
        selected: le,
        select: M,
        isSelected: A,
        months: oe,
        nextMonth: O,
        previousMonth: D,
        goToMonth: k,
        getModifiers: ce,
        components: r,
        classNames: c,
        styles: S,
        labels: a,
        formatters: i,
    };
    return j.createElement(
        ii.Provider,
        { value: H },
        j.createElement(
            r.Root,
            {
                rootRef: t.animate ? Ne : void 0,
                className: B,
                style: V,
                dir: t.dir,
                id: t.id,
                lang: t.lang ?? s.code,
                nonce: t.nonce,
                title: t.title,
                role: t.role,
                'aria-label': t[`aria-label`],
                'aria-labelledby': t[`aria-labelledby`],
                ...je,
            },
            j.createElement(
                r.Months,
                { className: c[Z.Months], style: S?.[Z.Months] },
                !t.hideNavigation &&
                    !d &&
                    j.createElement(r.Nav, {
                        'data-animated-nav': t.animate ? `true` : void 0,
                        className: c[Z.Nav],
                        style: S?.[Z.Nav],
                        'aria-label': R(),
                        onPreviousClick: Se,
                        onNextClick: Ce,
                        previousMonth: D,
                        nextMonth: O,
                    }),
                oe.map((e, n) => {
                    let a = t.reverseMonths ? oe.length - 1 - n : n;
                    return j.createElement(
                        r.Month,
                        {
                            'data-animated-month': t.animate ? `true` : void 0,
                            className: c[Z.Month],
                            style: S?.[Z.Month],
                            key: n,
                            displayIndex: n,
                            calendarMonth: e,
                        },
                        d === `around` &&
                            !t.hideNavigation &&
                            n === 0 &&
                            j.createElement(
                                r.PreviousMonthButton,
                                {
                                    type: `button`,
                                    className: c[Z.PreviousMonthButton],
                                    style: S?.[Z.PreviousMonthButton],
                                    tabIndex: D ? void 0 : -1,
                                    'aria-disabled': !D || void 0,
                                    'aria-label': me(D),
                                    onClick: Se,
                                    'data-animated-button': t.animate
                                        ? `true`
                                        : void 0,
                                },
                                j.createElement(r.Chevron, {
                                    disabled: !D || void 0,
                                    className: c[Z.Chevron],
                                    style: S?.[Z.Chevron],
                                    orientation:
                                        t.dir === `rtl` ? `right` : `left`,
                                }),
                            ),
                        j.createElement(
                            r.MonthCaption,
                            {
                                'data-animated-caption': t.animate
                                    ? `true`
                                    : void 0,
                                className: c[Z.MonthCaption],
                                style: S?.[Z.MonthCaption],
                                calendarMonth: e,
                                displayIndex: n,
                            },
                            l?.startsWith(`dropdown`)
                                ? j.createElement(
                                      r.DropdownNav,
                                      {
                                          className: c[Z.Dropdowns],
                                          style: S?.[Z.Dropdowns],
                                      },
                                      (() => {
                                          let n =
                                                  l === `dropdown` ||
                                                  l === `dropdown-months`
                                                      ? j.createElement(
                                                            r.MonthsDropdown,
                                                            {
                                                                key: `month`,
                                                                className:
                                                                    c[
                                                                        Z
                                                                            .MonthsDropdown
                                                                    ],
                                                                'aria-label':
                                                                    pe(),
                                                                disabled:
                                                                    !!t.disableNavigation,
                                                                onChange: ke(
                                                                    e.date,
                                                                    a,
                                                                ),
                                                                options: da(
                                                                    e.date,
                                                                    E,
                                                                    se,
                                                                    i,
                                                                    o,
                                                                ),
                                                                style: Me(
                                                                    Z.MonthsDropdown,
                                                                ),
                                                                value: o.getMonth(
                                                                    e.date,
                                                                ),
                                                            },
                                                        )
                                                      : j.createElement(
                                                            `span`,
                                                            { key: `month` },
                                                            w(e.date, o),
                                                        ),
                                              s =
                                                  l === `dropdown` ||
                                                  l === `dropdown-years`
                                                      ? j.createElement(
                                                            r.YearsDropdown,
                                                            {
                                                                key: `year`,
                                                                className:
                                                                    c[
                                                                        Z
                                                                            .YearsDropdown
                                                                    ],
                                                                'aria-label':
                                                                    ye(
                                                                        o.options,
                                                                    ),
                                                                disabled:
                                                                    !!t.disableNavigation,
                                                                onChange: Ae(
                                                                    e.date,
                                                                    a,
                                                                ),
                                                                options: ma(
                                                                    E,
                                                                    se,
                                                                    i,
                                                                    o,
                                                                    !!t.reverseYears,
                                                                ),
                                                                style: Me(
                                                                    Z.YearsDropdown,
                                                                ),
                                                                value: o.getYear(
                                                                    e.date,
                                                                ),
                                                            },
                                                        )
                                                      : j.createElement(
                                                            `span`,
                                                            { key: `year` },
                                                            re(e.date, o),
                                                        );
                                          return o.getMonthYearOrder() ===
                                              `year-first`
                                              ? [s, n]
                                              : [n, s];
                                      })(),
                                      j.createElement(
                                          `span`,
                                          {
                                              role: `status`,
                                              'aria-live': `polite`,
                                              style: {
                                                  border: 0,
                                                  clip: `rect(0 0 0 0)`,
                                                  height: `1px`,
                                                  margin: `-1px`,
                                                  overflow: `hidden`,
                                                  padding: 0,
                                                  position: `absolute`,
                                                  width: `1px`,
                                                  whiteSpace: `nowrap`,
                                                  wordWrap: `normal`,
                                              },
                                          },
                                          ee(e.date, o.options, o),
                                      ),
                                  )
                                : j.createElement(
                                      r.CaptionLabel,
                                      {
                                          className: c[Z.CaptionLabel],
                                          style: S?.[Z.CaptionLabel],
                                          role: `status`,
                                          'aria-live': `polite`,
                                      },
                                      ee(e.date, o.options, o),
                                  ),
                        ),
                        d === `around` &&
                            !t.hideNavigation &&
                            n === f - 1 &&
                            j.createElement(
                                r.NextMonthButton,
                                {
                                    type: `button`,
                                    className: c[Z.NextMonthButton],
                                    style: S?.[Z.NextMonthButton],
                                    tabIndex: O ? void 0 : -1,
                                    'aria-disabled': !O || void 0,
                                    'aria-label': he(O),
                                    onClick: Ce,
                                    'data-animated-button': t.animate
                                        ? `true`
                                        : void 0,
                                },
                                j.createElement(r.Chevron, {
                                    disabled: !O || void 0,
                                    className: c[Z.Chevron],
                                    style: S?.[Z.Chevron],
                                    orientation:
                                        t.dir === `rtl` ? `left` : `right`,
                                }),
                            ),
                        n === f - 1 &&
                            d === `after` &&
                            !t.hideNavigation &&
                            j.createElement(r.Nav, {
                                'data-animated-nav': t.animate
                                    ? `true`
                                    : void 0,
                                className: c[Z.Nav],
                                style: S?.[Z.Nav],
                                'aria-label': R(),
                                onPreviousClick: Se,
                                onNextClick: Ce,
                                previousMonth: D,
                                nextMonth: O,
                            }),
                        j.createElement(
                            r.MonthGrid,
                            {
                                role: `grid`,
                                'aria-multiselectable':
                                    u === `multiple` || u === `range`,
                                'aria-label':
                                    fe(e.date, o.options, o) || void 0,
                                className: c[Z.MonthGrid],
                                style: S?.[Z.MonthGrid],
                            },
                            !t.hideWeekdays &&
                                j.createElement(
                                    r.Weekdays,
                                    {
                                        'data-animated-weekdays': t.animate
                                            ? `true`
                                            : void 0,
                                        className: c[Z.Weekdays],
                                        style: S?.[Z.Weekdays],
                                    },
                                    x &&
                                        j.createElement(
                                            r.WeekNumberHeader,
                                            {
                                                'aria-label': ve(o.options),
                                                className:
                                                    c[Z.WeekNumberHeader],
                                                style: S?.[Z.WeekNumberHeader],
                                                scope: `col`,
                                            },
                                            te(),
                                        ),
                                    be.map((e) =>
                                        j.createElement(
                                            r.Weekday,
                                            {
                                                'aria-label': ge(
                                                    e,
                                                    o.options,
                                                    o,
                                                ),
                                                className: c[Z.Weekday],
                                                key: String(e),
                                                style: S?.[Z.Weekday],
                                                scope: `col`,
                                            },
                                            ne(e, o.options, o),
                                        ),
                                    ),
                                ),
                            j.createElement(
                                r.Weeks,
                                {
                                    'data-animated-weeks': t.animate
                                        ? `true`
                                        : void 0,
                                    className: c[Z.Weeks],
                                    style: S?.[Z.Weeks],
                                },
                                e.weeks.map((e) =>
                                    j.createElement(
                                        r.Week,
                                        {
                                            className: c[Z.Week],
                                            key: e.weekNumber,
                                            style: S?.[Z.Week],
                                            week: e,
                                        },
                                        x &&
                                            j.createElement(
                                                r.WeekNumber,
                                                {
                                                    week: e,
                                                    style: S?.[Z.WeekNumber],
                                                    'aria-label': _e(
                                                        e.weekNumber,
                                                        { locale: s },
                                                    ),
                                                    className: c[Z.WeekNumber],
                                                    scope: `row`,
                                                    role: `rowheader`,
                                                },
                                                T(e.weekNumber, o),
                                            ),
                                        e.days.map((e) => {
                                            let { date: n } = e,
                                                i = ce(e);
                                            if (
                                                ((i[Q.focused] =
                                                    !i.hidden &&
                                                    !!ue?.isEqualTo(e)),
                                                (i[ni.selected] =
                                                    A?.(n) || i.selected),
                                                Ai(le))
                                            ) {
                                                let { from: e, to: t } = le;
                                                ((i[ni.range_start] = !!(
                                                    e &&
                                                    t &&
                                                    o.isSameDay(n, e)
                                                )),
                                                    (i[ni.range_end] = !!(
                                                        e &&
                                                        t &&
                                                        o.isSameDay(n, t)
                                                    )),
                                                    (i[ni.range_middle] = Oi(
                                                        le,
                                                        n,
                                                        !0,
                                                        o,
                                                    )));
                                            }
                                            let a = fa(i, S, t.modifiersStyles),
                                                s = Li(
                                                    i,
                                                    c,
                                                    t.modifiersClassNames,
                                                ),
                                                l =
                                                    !xe && !i.hidden
                                                        ? L(n, i, o.options, o)
                                                        : void 0;
                                            return j.createElement(
                                                r.Day,
                                                {
                                                    key: `${e.isoDate}_${e.displayMonthId}`,
                                                    day: e,
                                                    modifiers: i,
                                                    className: s.join(` `),
                                                    style: a,
                                                    role: `gridcell`,
                                                    'aria-selected':
                                                        i.selected || void 0,
                                                    'aria-label': l,
                                                    'data-day': e.isoDate,
                                                    'data-month': e.outside
                                                        ? e.dateMonthId
                                                        : void 0,
                                                    'data-selected':
                                                        i.selected || void 0,
                                                    'data-disabled':
                                                        i.disabled || void 0,
                                                    'data-hidden':
                                                        i.hidden || void 0,
                                                    'data-outside':
                                                        e.outside || void 0,
                                                    'data-focused':
                                                        i.focused || void 0,
                                                    'data-today':
                                                        i.today || void 0,
                                                },
                                                !i.hidden && xe
                                                    ? j.createElement(
                                                          r.DayButton,
                                                          {
                                                              className:
                                                                  c[
                                                                      Z
                                                                          .DayButton
                                                                  ],
                                                              style: S?.[
                                                                  Z.DayButton
                                                              ],
                                                              type: `button`,
                                                              day: e,
                                                              modifiers: i,
                                                              disabled:
                                                                  (!i.focused &&
                                                                      i.disabled) ||
                                                                  void 0,
                                                              'aria-disabled':
                                                                  (i.focused &&
                                                                      i.disabled) ||
                                                                  void 0,
                                                              tabIndex: P(e)
                                                                  ? 0
                                                                  : -1,
                                                              'aria-label': de(
                                                                  n,
                                                                  i,
                                                                  o.options,
                                                                  o,
                                                              ),
                                                              onClick: z(e, i),
                                                              onBlur: Te(e, i),
                                                              onFocus: we(e, i),
                                                              onKeyDown: Ee(
                                                                  e,
                                                                  i,
                                                              ),
                                                              onMouseEnter: De(
                                                                  e,
                                                                  i,
                                                              ),
                                                              onMouseLeave: Oe(
                                                                  e,
                                                                  i,
                                                              ),
                                                          },
                                                          C(n, o.options, o),
                                                      )
                                                    : !i.hidden &&
                                                          C(
                                                              e.date,
                                                              o.options,
                                                              o,
                                                          ),
                                            );
                                        }),
                                    ),
                                ),
                            ),
                        ),
                    );
                }),
            ),
            t.footer &&
                j.createElement(
                    r.Footer,
                    {
                        className: c[Z.Footer],
                        style: S?.[Z.Footer],
                        role: `status`,
                        'aria-live': `polite`,
                    },
                    t.footer,
                ),
        ),
    );
}
var $a = n();
function eo(e) {
    let t = (0, $a.c)(49),
        n,
        r,
        i,
        a,
        o,
        s,
        c,
        l;
    t[0] === e
        ? ((n = t[1]),
          (r = t[2]),
          (i = t[3]),
          (a = t[4]),
          (o = t[5]),
          (s = t[6]),
          (c = t[7]),
          (l = t[8]))
        : (({
              className: n,
              classNames: r,
              showOutsideDays: s,
              captionLayout: c,
              buttonVariant: l,
              formatters: a,
              components: i,
              ...o
          } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a),
          (t[5] = o),
          (t[6] = s),
          (t[7] = c),
          (t[8] = l));
    let u = s === void 0 || s,
        f = c === void 0 ? `label` : c,
        m = l === void 0 ? `ghost` : l,
        h = Bi(),
        g = Qa,
        _ = p(
            `group/calendar bg-background p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent`,
            String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
            String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
            n,
        ),
        v;
    t[9] === a
        ? (v = t[10])
        : ((v = { formatMonthDropdown: io, ...a }), (t[9] = a), (t[10] = v));
    let y = p(`w-fit`, h.root),
        b = p(`relative flex flex-col gap-4 md:flex-row`, h.months),
        x = p(`flex w-full flex-col gap-4`, h.month),
        S = p(
            `absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1`,
            h.nav,
        ),
        ee = p(
            d({ variant: m }),
            `size-(--cell-size) p-0 select-none aria-disabled:opacity-50`,
            h.button_previous,
        ),
        C = p(
            d({ variant: m }),
            `size-(--cell-size) p-0 select-none aria-disabled:opacity-50`,
            h.button_next,
        ),
        w = p(
            `flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)`,
            h.month_caption,
        ),
        T = p(
            `flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium`,
            h.dropdowns,
        ),
        te = p(
            `relative rounded-md border border-input shadow-xs has-focus:border-ring has-focus:ring-[3px] has-focus:ring-ring/50`,
            h.dropdown_root,
        ),
        ne = p(`absolute inset-0 bg-popover opacity-0`, h.dropdown),
        re = p(
            `font-medium select-none`,
            f === `label`
                ? `text-sm`
                : `flex h-8 items-center gap-1 rounded-md pr-1 pl-2 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground`,
            h.caption_label,
        ),
        ie = p(`w-full border-collapse`, h.month_grid),
        ae = p(`flex`, h.weekdays),
        oe = p(
            `flex-1 rounded-md text-[0.8rem] font-normal text-muted-foreground select-none`,
            h.weekday,
        ),
        E = p(`mt-2 flex w-full`, h.week),
        se = p(`w-(--cell-size) select-none`, h.week_number_header),
        D = p(`text-[0.8rem] text-muted-foreground select-none`, h.week_number),
        O = p(
            `group/day relative aspect-square h-full w-full p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-md`,
            o.showWeekNumber
                ? `[&:nth-child(2)[data-selected=true]_button]:rounded-l-md`
                : `[&:first-child[data-selected=true]_button]:rounded-l-md`,
            h.day,
        ),
        k = p(`rounded-l-md bg-accent`, h.range_start),
        ce = p(`rounded-none`, h.range_middle),
        A = p(`rounded-r-md bg-accent`, h.range_end),
        j = p(
            `rounded-md bg-secondary text-secondary-foreground data-[selected=true]:rounded-none data-[selected=true]:bg-transparent`,
            h.today,
        ),
        le = p(
            `text-muted-foreground aria-selected:text-muted-foreground`,
            h.outside,
        ),
        N = p(`text-muted-foreground opacity-50`, h.disabled),
        ue = p(`invisible`, h.hidden),
        P;
    t[11] !== r ||
    t[12] !== ee ||
    t[13] !== C ||
    t[14] !== w ||
    t[15] !== T ||
    t[16] !== te ||
    t[17] !== ne ||
    t[18] !== re ||
    t[19] !== ie ||
    t[20] !== ae ||
    t[21] !== oe ||
    t[22] !== E ||
    t[23] !== se ||
    t[24] !== D ||
    t[25] !== O ||
    t[26] !== k ||
    t[27] !== ce ||
    t[28] !== A ||
    t[29] !== j ||
    t[30] !== le ||
    t[31] !== N ||
    t[32] !== ue ||
    t[33] !== y ||
    t[34] !== b ||
    t[35] !== x ||
    t[36] !== S
        ? ((P = {
              root: y,
              months: b,
              month: x,
              nav: S,
              button_previous: ee,
              button_next: C,
              month_caption: w,
              dropdowns: T,
              dropdown_root: te,
              dropdown: ne,
              caption_label: re,
              month_grid: ie,
              weekdays: ae,
              weekday: oe,
              week: E,
              week_number_header: se,
              week_number: D,
              day: O,
              range_start: k,
              range_middle: ce,
              range_end: A,
              today: j,
              outside: le,
              disabled: N,
              hidden: ue,
              ...r,
          }),
          (t[11] = r),
          (t[12] = ee),
          (t[13] = C),
          (t[14] = w),
          (t[15] = T),
          (t[16] = te),
          (t[17] = ne),
          (t[18] = re),
          (t[19] = ie),
          (t[20] = ae),
          (t[21] = oe),
          (t[22] = E),
          (t[23] = se),
          (t[24] = D),
          (t[25] = O),
          (t[26] = k),
          (t[27] = ce),
          (t[28] = A),
          (t[29] = j),
          (t[30] = le),
          (t[31] = N),
          (t[32] = ue),
          (t[33] = y),
          (t[34] = b),
          (t[35] = x),
          (t[36] = S),
          (t[37] = P))
        : (P = t[37]);
    let F;
    t[38] === i
        ? (F = t[39])
        : ((F = { Root: ro, Chevron: no, DayButton: ao, WeekNumber: to, ...i }),
          (t[38] = i),
          (t[39] = F));
    let I;
    return (
        t[40] !== g ||
        t[41] !== f ||
        t[42] !== o ||
        t[43] !== u ||
        t[44] !== P ||
        t[45] !== F ||
        t[46] !== _ ||
        t[47] !== v
            ? ((I = (0, M.jsx)(g, {
                  showOutsideDays: u,
                  className: _,
                  captionLayout: f,
                  formatters: v,
                  classNames: P,
                  components: F,
                  ...o,
              })),
              (t[40] = g),
              (t[41] = f),
              (t[42] = o),
              (t[43] = u),
              (t[44] = P),
              (t[45] = F),
              (t[46] = _),
              (t[47] = v),
              (t[48] = I))
            : (I = t[48]),
        I
    );
}
function to(e) {
    let { children: t, ...n } = e;
    return (0, M.jsx)(`td`, {
        ...n,
        children: (0, M.jsx)(`div`, {
            className: `flex size-(--cell-size) items-center justify-center text-center`,
            children: t,
        }),
    });
}
function no(e) {
    let { className: t, orientation: n, ...r } = e;
    return n === `left`
        ? (0, M.jsx)(A, { className: p(`size-4`, t), ...r })
        : n === `right`
          ? (0, M.jsx)(s, { className: p(`size-4`, t), ...r })
          : (0, M.jsx)(m, { className: p(`size-4`, t), ...r });
}
function ro(e) {
    let { className: t, rootRef: n, ...r } = e;
    return (0, M.jsx)(`div`, {
        'data-slot': `calendar`,
        ref: n,
        className: p(t),
        ...r,
    });
}
function io(e) {
    return e.toLocaleString(`default`, { month: `short` });
}
function ao(e) {
    let t = (0, $a.c)(19),
        n,
        r,
        i,
        a;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
        : (({ className: n, day: r, modifiers: i, ...a } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a));
    let o = Bi(),
        s = j.useRef(null),
        c,
        l;
    (t[5] === i.focused
        ? ((c = t[6]), (l = t[7]))
        : ((c = () => {
              i.focused && s.current?.focus();
          }),
          (l = [i.focused]),
          (t[5] = i.focused),
          (t[6] = c),
          (t[7] = l)),
        j.useEffect(c, l));
    let u = f,
        d;
    t[8] === r.date
        ? (d = t[9])
        : ((d = r.date.toLocaleDateString()), (t[8] = r.date), (t[9] = d));
    let m = i.selected && !i.range_start && !i.range_end && !i.range_middle,
        h = i.range_start,
        g = i.range_end,
        _ = i.range_middle,
        v = p(
            `flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal hover:bg-secondary hover:text-secondary-foreground group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-primary group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-primary/25 data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-primary/90 data-[range-end=true]:hover:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-secondary data-[range-middle=true]:text-secondary-foreground data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-primary/90 data-[range-start=true]:hover:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:hover:bg-primary/90 data-[selected-single=true]:hover:text-primary-foreground [&>span]:text-xs [&>span]:opacity-70`,
            o.day,
            n,
        ),
        y;
    return (
        t[10] !== u ||
        t[11] !== i.range_end ||
        t[12] !== i.range_middle ||
        t[13] !== i.range_start ||
        t[14] !== a ||
        t[15] !== v ||
        t[16] !== d ||
        t[17] !== m
            ? ((y = (0, M.jsx)(u, {
                  ref: s,
                  variant: `ghost`,
                  size: `icon`,
                  'data-day': d,
                  'data-selected-single': m,
                  'data-range-start': h,
                  'data-range-end': g,
                  'data-range-middle': _,
                  className: v,
                  ...a,
              })),
              (t[10] = u),
              (t[11] = i.range_end),
              (t[12] = i.range_middle),
              (t[13] = i.range_start),
              (t[14] = a),
              (t[15] = v),
              (t[16] = d),
              (t[17] = m),
              (t[18] = y))
            : (y = t[18]),
        y
    );
}
function oo(e) {
    let t = (0, $a.c)(4),
        n;
    t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
    let r;
    return (
        t[2] === n
            ? (r = t[3])
            : ((r = (0, M.jsx)(fe, { 'data-slot': `popover`, ...n })),
              (t[2] = n),
              (t[3] = r)),
        r
    );
}
function so(e) {
    let t = (0, $a.c)(4),
        n;
    t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
    let r;
    return (
        t[2] === n
            ? (r = t[3])
            : ((r = (0, M.jsx)(R, { 'data-slot': `popover-trigger`, ...n })),
              (t[2] = n),
              (t[3] = r)),
        r
    );
}
function co(e) {
    let t = (0, $a.c)(12),
        n,
        r,
        i,
        a;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
        : (({ className: n, align: i, sideOffset: a, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a));
    let o = i === void 0 ? `center` : i,
        s = a === void 0 ? 4 : a,
        c;
    t[5] === n
        ? (c = t[6])
        : ((c = _(
              `z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95`,
              n,
          )),
          (t[5] = n),
          (t[6] = c));
    let l;
    return (
        t[7] !== o || t[8] !== r || t[9] !== s || t[10] !== c
            ? ((l = (0, M.jsx)(_e, {
                  children: (0, M.jsx)(ye, {
                      'data-slot': `popover-content`,
                      align: o,
                      sideOffset: s,
                      className: c,
                      ...r,
                  }),
              })),
              (t[7] = o),
              (t[8] = r),
              (t[9] = s),
              (t[10] = c),
              (t[11] = l))
            : (l = t[11]),
        l
    );
}
function lo(e) {
    if (!e) return;
    if (e instanceof Date) return Ke(e) ? e : void 0;
    let t = e.trim();
    if (t === ``) return;
    if (/^\d{4}-\d{2}-\d{2}$/.test(t)) {
        let e = tr(t, `yyyy-MM-dd`, new Date());
        return Ke(e) ? e : void 0;
    }
    let n = ar(t);
    return Ke(n) ? n : void 0;
}
function uo(e) {
    let t = (0, $a.c)(121),
        {
            id: n,
            name: r,
            label: i,
            error: s,
            value: d,
            onChange: m,
            onDateChange: h,
            placeholder: _,
            displayFormat: v,
            valueFormat: y,
            withTime: b,
            clearable: x,
            disabled: S,
            required: ee,
            minDate: C,
            maxDate: w,
            containerClassName: T,
            labelClassName: te,
            className: ne,
            contentClassName: re,
            align: ie,
            calendarProps: ae,
        } = e,
        oe = _ === void 0 ? `Pick a date` : _,
        E = b !== void 0 && b,
        se = x !== void 0 && x,
        D = S !== void 0 && S,
        O = ee !== void 0 && ee,
        k = ie === void 0 ? `start` : ie,
        ce = (0, j.useId)(),
        A = n ?? r ?? ce,
        [le, N] = (0, j.useState)(!1),
        ue = v ?? (E ? `PP p` : `PP`),
        P = y ?? (E ? `yyyy-MM-dd'T'HH:mm` : `yyyy-MM-dd`),
        F,
        I,
        de,
        L,
        fe,
        pe,
        R,
        me,
        he,
        ge,
        _e,
        ve,
        ye,
        be,
        xe,
        Se,
        Ce,
        z,
        we,
        Te,
        Ee,
        De,
        Oe,
        ke;
    if (
        t[0] !== ne ||
        t[1] !== T ||
        t[2] !== D ||
        t[3] !== ue ||
        t[4] !== P ||
        t[5] !== s ||
        t[6] !== i ||
        t[7] !== te ||
        t[8] !== w ||
        t[9] !== C ||
        t[10] !== r ||
        t[11] !== m ||
        t[12] !== h ||
        t[13] !== le ||
        t[14] !== A ||
        t[15] !== oe ||
        t[16] !== O ||
        t[17] !== d ||
        t[18] !== E
    ) {
        ((R = lo(d)), (ke = R ? Ht(R, `HH:mm`) : `09:00`));
        let e;
        t[43] !== P || t[44] !== m || t[45] !== h
            ? ((e = (e, t) => {
                  (h?.(e), m?.(e ? Ht(e, P) : ``), t && e && N(!1));
              }),
              (t[43] = P),
              (t[44] = m),
              (t[45] = h),
              (t[46] = e))
            : (e = t[46]);
        let n = e;
        ((fe = (e) => {
            if (!e) n(void 0, !1);
            else if (E) {
                let [t, r] = ke.split(`:`).map(Number),
                    i = new Date(e);
                (i.setHours(t || 0, r || 0, 0, 0), n(i, !1));
            } else n(e, !0);
        }),
            (pe = (e) => {
                if (!e) return;
                let [t, r] = e.split(`:`).map(Number),
                    i = R ? new Date(R) : new Date();
                (i.setHours(t || 0, r || 0, 0, 0), n(i, !1));
            }));
        let o;
        (t[47] !== w || t[48] !== C
            ? ((o =
                  C || w
                      ? (e) => (C ? e < C : !1) || (w ? e > w : !1)
                      : void 0),
              (t[47] = w),
              (t[48] = C),
              (t[49] = o))
            : (o = t[49]),
            (L = o),
            t[50] === T
                ? (z = t[51])
                : ((z = p(`grid min-w-0 gap-2`, T)), (t[50] = T), (t[51] = z)),
            t[52] !== i || t[53] !== te || t[54] !== A || t[55] !== O
                ? ((we =
                      i != null &&
                      (0, M.jsxs)(g, {
                          htmlFor: A,
                          className: te,
                          children: [
                              i,
                              O &&
                                  (0, M.jsx)(`span`, {
                                      className: `ml-0.5 text-destructive`,
                                      children: `*`,
                                  }),
                          ],
                      })),
                  (t[52] = i),
                  (t[53] = te),
                  (t[54] = A),
                  (t[55] = O),
                  (t[56] = we))
                : (we = t[56]),
            (Te =
                r &&
                (0, M.jsx)(`input`, {
                    type: `hidden`,
                    name: r,
                    value: R ? Ht(R, P) : ``,
                    required: O,
                })),
            (de = oo),
            (Se = le),
            (Ce = N),
            (I = so),
            (xe = !0),
            (F = f),
            (he = A),
            (ge = `button`),
            (_e = `outline`),
            (ve = D),
            (ye = s ? !0 : void 0));
        let c = !R && `text-muted-foreground`,
            l = s && `border-destructive`;
        (t[57] !== ne || t[58] !== c || t[59] !== l
            ? ((be = p(
                  `h-10 w-full min-w-0 justify-between overflow-hidden rounded-[10px] px-3 font-normal hover:border-primary/40 focus-visible:border-primary focus-visible:ring-primary/25 data-[state=open]:border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/20`,
                  c,
                  l,
                  ne,
              )),
              (t[57] = ne),
              (t[58] = c),
              (t[59] = l),
              (t[60] = be))
            : (be = t[60]),
            (Oe = `flex min-w-0 flex-1 items-center gap-2 overflow-hidden`));
        let u = le || R ? `text-primary` : `text-muted-foreground`,
            _;
        (t[61] === u
            ? (_ = t[62])
            : ((_ = p(`size-4 shrink-0`, u)), (t[61] = u), (t[62] = _)),
            t[63] === _
                ? (me = t[64])
                : ((me = (0, M.jsx)(a, { className: _ })),
                  (t[63] = _),
                  (t[64] = me)),
            (Ee = `truncate`),
            (De = R ? Ht(R, ue) : oe),
            (t[0] = ne),
            (t[1] = T),
            (t[2] = D),
            (t[3] = ue),
            (t[4] = P),
            (t[5] = s),
            (t[6] = i),
            (t[7] = te),
            (t[8] = w),
            (t[9] = C),
            (t[10] = r),
            (t[11] = m),
            (t[12] = h),
            (t[13] = le),
            (t[14] = A),
            (t[15] = oe),
            (t[16] = O),
            (t[17] = d),
            (t[18] = E),
            (t[19] = F),
            (t[20] = I),
            (t[21] = de),
            (t[22] = L),
            (t[23] = fe),
            (t[24] = pe),
            (t[25] = R),
            (t[26] = me),
            (t[27] = he),
            (t[28] = ge),
            (t[29] = _e),
            (t[30] = ve),
            (t[31] = ye),
            (t[32] = be),
            (t[33] = xe),
            (t[34] = Se),
            (t[35] = Ce),
            (t[36] = z),
            (t[37] = we),
            (t[38] = Te),
            (t[39] = Ee),
            (t[40] = De),
            (t[41] = Oe),
            (t[42] = ke));
    } else
        ((F = t[19]),
            (I = t[20]),
            (de = t[21]),
            (L = t[22]),
            (fe = t[23]),
            (pe = t[24]),
            (R = t[25]),
            (me = t[26]),
            (he = t[27]),
            (ge = t[28]),
            (_e = t[29]),
            (ve = t[30]),
            (ye = t[31]),
            (be = t[32]),
            (xe = t[33]),
            (Se = t[34]),
            (Ce = t[35]),
            (z = t[36]),
            (we = t[37]),
            (Te = t[38]),
            (Ee = t[39]),
            (De = t[40]),
            (Oe = t[41]),
            (ke = t[42]));
    let Ae;
    t[65] !== Ee || t[66] !== De
        ? ((Ae = (0, M.jsx)(`span`, { className: Ee, children: De })),
          (t[65] = Ee),
          (t[66] = De),
          (t[67] = Ae))
        : (Ae = t[67]);
    let B;
    t[68] !== me || t[69] !== Ae || t[70] !== Oe
        ? ((B = (0, M.jsxs)(`span`, { className: Oe, children: [me, Ae] })),
          (t[68] = me),
          (t[69] = Ae),
          (t[70] = Oe),
          (t[71] = B))
        : (B = t[71]);
    let V;
    t[72] !== se || t[73] !== D || t[74] !== fe || t[75] !== R
        ? ((V =
              se &&
              R &&
              !D &&
              (0, M.jsx)(`span`, {
                  role: `button`,
                  tabIndex: 0,
                  'aria-label': `Clear date`,
                  onClick: (e) => {
                      (e.stopPropagation(), fe(void 0));
                  },
                  onKeyDown: (e) => {
                      (e.key === `Enter` || e.key === ` `) &&
                          (e.preventDefault(), e.stopPropagation(), fe(void 0));
                  },
                  className: `ml-2 rounded-sm p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground`,
                  children: (0, M.jsx)(l, { className: `size-3.5` }),
              })),
          (t[72] = se),
          (t[73] = D),
          (t[74] = fe),
          (t[75] = R),
          (t[76] = V))
        : (V = t[76]);
    let je;
    t[77] !== F ||
    t[78] !== he ||
    t[79] !== ge ||
    t[80] !== _e ||
    t[81] !== ve ||
    t[82] !== ye ||
    t[83] !== be ||
    t[84] !== B ||
    t[85] !== V
        ? ((je = (0, M.jsxs)(F, {
              id: he,
              type: ge,
              variant: _e,
              disabled: ve,
              'aria-invalid': ye,
              className: be,
              children: [B, V],
          })),
          (t[77] = F),
          (t[78] = he),
          (t[79] = ge),
          (t[80] = _e),
          (t[81] = ve),
          (t[82] = ye),
          (t[83] = be),
          (t[84] = B),
          (t[85] = V),
          (t[86] = je))
        : (je = t[86]);
    let Me;
    t[87] !== I || t[88] !== xe || t[89] !== je
        ? ((Me = (0, M.jsx)(I, { asChild: xe, children: je })),
          (t[87] = I),
          (t[88] = xe),
          (t[89] = je),
          (t[90] = Me))
        : (Me = t[90]);
    let Ne;
    t[91] === re
        ? (Ne = t[92])
        : ((Ne = p(`w-auto p-0`, re)), (t[91] = re), (t[92] = Ne));
    let H;
    t[93] !== ae || t[94] !== L || t[95] !== fe || t[96] !== R
        ? ((H = (0, M.jsx)(eo, {
              mode: `single`,
              selected: R,
              onSelect: fe,
              defaultMonth: R,
              disabled: L,
              autoFocus: !0,
              ...ae,
          })),
          (t[93] = ae),
          (t[94] = L),
          (t[95] = fe),
          (t[96] = R),
          (t[97] = H))
        : (H = t[97]);
    let U;
    t[98] !== pe || t[99] !== ke || t[100] !== E
        ? ((U =
              E &&
              (0, M.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-2 border-t border-border p-3`,
                  children: [
                      (0, M.jsxs)(`div`, {
                          className: `flex items-center gap-2 text-xs font-medium text-muted-foreground`,
                          children: [
                              (0, M.jsx)(o, { className: `size-3.5` }),
                              (0, M.jsx)(`span`, { children: `Time` }),
                          ],
                      }),
                      (0, M.jsxs)(`div`, {
                          className: `flex items-center gap-2`,
                          children: [
                              (0, M.jsx)(c, {
                                  type: `time`,
                                  value: ke,
                                  onChange: (e) => pe(e.target.value),
                                  className: `h-8 w-auto text-xs focus-visible:border-primary focus-visible:ring-primary/25`,
                              }),
                              (0, M.jsx)(f, {
                                  type: `button`,
                                  size: `sm`,
                                  variant: `secondary`,
                                  className: `h-8 px-2.5 text-xs`,
                                  onClick: () => N(!1),
                                  children: `Done`,
                              }),
                          ],
                      }),
                  ],
              })),
          (t[98] = pe),
          (t[99] = ke),
          (t[100] = E),
          (t[101] = U))
        : (U = t[101]);
    let W;
    t[102] !== k || t[103] !== Ne || t[104] !== H || t[105] !== U
        ? ((W = (0, M.jsxs)(co, { align: k, className: Ne, children: [H, U] })),
          (t[102] = k),
          (t[103] = Ne),
          (t[104] = H),
          (t[105] = U),
          (t[106] = W))
        : (W = t[106]);
    let Pe;
    t[107] !== de ||
    t[108] !== Se ||
    t[109] !== Ce ||
    t[110] !== Me ||
    t[111] !== W
        ? ((Pe = (0, M.jsxs)(de, {
              open: Se,
              onOpenChange: Ce,
              children: [Me, W],
          })),
          (t[107] = de),
          (t[108] = Se),
          (t[109] = Ce),
          (t[110] = Me),
          (t[111] = W),
          (t[112] = Pe))
        : (Pe = t[112]);
    let Fe;
    t[113] === s
        ? (Fe = t[114])
        : ((Fe = (0, M.jsx)(u, { message: s })), (t[113] = s), (t[114] = Fe));
    let Ie;
    return (
        t[115] !== z ||
        t[116] !== we ||
        t[117] !== Te ||
        t[118] !== Pe ||
        t[119] !== Fe
            ? ((Ie = (0, M.jsxs)(`div`, {
                  className: z,
                  children: [we, Te, Pe, Fe],
              })),
              (t[115] = z),
              (t[116] = we),
              (t[117] = Te),
              (t[118] = Pe),
              (t[119] = Fe),
              (t[120] = Ie))
            : (Ie = t[120]),
        Ie
    );
}
export { uo as t };
