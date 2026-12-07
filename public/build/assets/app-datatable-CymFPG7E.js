import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './with-selector-BJvksL_U.js';
import { t as a } from './createLucideIcon-i3ETMZdy.js';
import {
    Cn as o,
    Sn as s,
    Tn as c,
    Wn as l,
    _n as u,
    bn as d,
    vn as f,
    xn as p,
    yn as m,
} from './app-vZQhOQgb.js';
import { t as h } from './eye-off-D2k52IgQ.js';
import { t as g } from './button-CA1PmE-k.js';
import { t as _ } from './utils-eYyV2iIu.js';
import { t as v } from './data-table-pagination-Bin332nW.js';
import { t as y } from './settings-2-C8rt6zqw.js';
import { t as b } from './dist-wxbqfqV1.js';
var ee = a(`ArrowDown`, [
        [`path`, { d: `M12 5v14`, key: `s699le` }],
        [`path`, { d: `m19 12-7 7-7-7`, key: `1idqje` }],
    ]),
    x = a(`ArrowUp`, [
        [`path`, { d: `m5 12 7-7 7 7`, key: `hav0vg` }],
        [`path`, { d: `M12 19V5`, key: `x0mq9r` }],
    ]),
    te = a(`Search`, [
        [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
        [`path`, { d: `m21 21-4.3-4.3`, key: `1qie3q` }],
    ]),
    S = e(n(), 1);
function C(e) {
    return w(e) || typeof e == `function` || T(e);
}
function w(e) {
    return (
        typeof e == `function` &&
        (() => {
            let t = Object.getPrototypeOf(e);
            return t.prototype && t.prototype.isReactComponent;
        })()
    );
}
function T(e) {
    return (
        typeof e == `object` &&
        typeof e.$$typeof == `symbol` &&
        [`react.memo`, `react.forward_ref`].includes(e.$$typeof.description)
    );
}
function E(e, t) {
    return e == null ? null : C(e) ? S.createElement(e, t) : e;
}
function D(e) {
    if (`cell` in e && e.cell) {
        let t = e.cell,
            n = t.column.columnDef,
            r = t,
            i = n;
        return r.getIsAggregated?.()
            ? E(i.aggregatedCell ?? n.cell, t.getContext())
            : r.getIsPlaceholder?.()
              ? null
              : E(n.cell, t.getContext());
    }
    return `header` in e && e.header
        ? E(e.header.column.columnDef.header, e.header.getContext())
        : `footer` in e && e.footer
          ? E(e.footer.column.columnDef.footer, e.footer.getContext())
          : null;
}
function O({ update: e, notify: t, unwatched: n }) {
    return {
        link: r,
        unlink: i,
        propagate: a,
        checkDirty: o,
        shallowPropagate: s,
    };
    function r(e, t, n) {
        let r = t.depsTail;
        if (r !== void 0 && r.dep === e) return;
        let i = r === void 0 ? t.deps : r.nextDep;
        if (i !== void 0 && i.dep === e) {
            ((i.version = n), (t.depsTail = i));
            return;
        }
        let a = e.subsTail;
        if (a !== void 0 && a.version === n && a.sub === t) return;
        let o =
            (t.depsTail =
            e.subsTail =
                {
                    version: n,
                    dep: e,
                    sub: t,
                    prevDep: r,
                    nextDep: i,
                    prevSub: a,
                    nextSub: void 0,
                });
        (i !== void 0 && (i.prevDep = o),
            r === void 0 ? (t.deps = o) : (r.nextDep = o),
            a === void 0 ? (e.subs = o) : (a.nextSub = o));
    }
    function i(e, t = e.sub) {
        let r = e.dep,
            i = e.prevDep,
            a = e.nextDep,
            o = e.nextSub,
            s = e.prevSub;
        return (
            a === void 0 ? (t.depsTail = i) : (a.prevDep = i),
            i === void 0 ? (t.deps = a) : (i.nextDep = a),
            o === void 0 ? (r.subsTail = s) : (o.prevSub = s),
            s === void 0 ? (r.subs = o) === void 0 && n(r) : (s.nextSub = o),
            a
        );
    }
    function a(e) {
        let n = e.nextSub,
            r;
        top: do {
            let i = e.sub,
                a = i.flags;
            if (
                (a & 60
                    ? a & 12
                        ? a & 4
                            ? !(a & 48) && c(e, i)
                                ? ((i.flags = a | 40), (a &= 1))
                                : (a = 0)
                            : (i.flags = (a & -9) | 32)
                        : (a = 0)
                    : (i.flags = a | 32),
                a & 2 && t(i),
                a & 1)
            ) {
                let t = i.subs;
                if (t !== void 0) {
                    let i = (e = t).nextSub;
                    i !== void 0 && ((r = { value: n, prev: r }), (n = i));
                    continue;
                }
            }
            if ((e = n) !== void 0) n = e.nextSub;
            else {
                for (; r !== void 0;)
                    if (((e = r.value), (r = r.prev), e !== void 0)) {
                        n = e.nextSub;
                        continue top;
                    }
                break;
            }
        } while (1);
    }
    function o(t, n) {
        let r,
            i = 0,
            a = !1;
        top: do {
            let o = t.dep,
                c = o.flags;
            if (n.flags & 16) a = !0;
            else if ((c & 17) == 17) {
                if (e(o)) {
                    let e = o.subs;
                    (e.nextSub !== void 0 && s(e), (a = !0));
                }
            } else if ((c & 33) == 33) {
                ((t.nextSub !== void 0 || t.prevSub !== void 0) &&
                    (r = { value: t, prev: r }),
                    (t = o.deps),
                    (n = o),
                    ++i);
                continue;
            }
            if (!a) {
                let e = t.nextDep;
                if (e !== void 0) {
                    t = e;
                    continue;
                }
            }
            for (; i--;) {
                let i = n.subs,
                    o = i.nextSub !== void 0;
                if ((o ? ((t = r.value), (r = r.prev)) : (t = i), a)) {
                    if (e(n)) {
                        (o && s(i), (n = t.sub));
                        continue;
                    }
                    a = !1;
                } else n.flags &= -33;
                n = t.sub;
                let c = t.nextDep;
                if (c !== void 0) {
                    t = c;
                    continue top;
                }
            }
            return a;
        } while (1);
    }
    function s(e) {
        do {
            let n = e.sub,
                r = n.flags;
            (r & 48) == 32 && ((n.flags = r | 16), (r & 6) == 2 && t(n));
        } while ((e = e.nextSub) !== void 0);
    }
    function c(e, t) {
        let n = t.depsTail;
        for (; n !== void 0;) {
            if (n === e) return !0;
            n = n.prevDep;
        }
        return !1;
    }
}
function ne(e, t, n) {
    let r = typeof e == `object`,
        i = r ? e : void 0;
    return {
        next: (r ? e.next : e)?.bind(i),
        error: (r ? e.error : t)?.bind(i),
        complete: (r ? e.complete : n)?.bind(i),
    };
}
var re = [],
    ie = 0,
    {
        link: ae,
        unlink: oe,
        propagate: se,
        checkDirty: ce,
        shallowPropagate: le,
    } = O({
        update(e) {
            return e._update();
        },
        notify(e) {
            ((re[ue++] = e), (e.flags &= -3));
        },
        unwatched(e) {
            e.depsTail !== void 0 &&
                ((e.depsTail = void 0), (e.flags = 17), M(e));
        },
    }),
    k = 0,
    ue = 0,
    A,
    j = 0;
function de(e) {
    try {
        (++j, e());
    } finally {
        --j || fe();
    }
}
function M(e) {
    let t = e.depsTail,
        n = t === void 0 ? e.deps : t.nextDep;
    for (; n !== void 0;) n = oe(n, e);
}
function fe() {
    if (!(j > 0)) {
        for (; k < ue;) {
            let e = re[k];
            ((re[k++] = void 0), e.notify());
        }
        ((k = 0), (ue = 0));
    }
}
function N(e, t) {
    let n = typeof e == `function`,
        r = e,
        i = {
            _snapshot: n ? void 0 : e,
            subs: void 0,
            subsTail: void 0,
            deps: void 0,
            depsTail: void 0,
            flags: +!n,
            get() {
                return (A !== void 0 && ae(i, A, ie), i._snapshot);
            },
            subscribe(e) {
                let t = ne(e),
                    n = { current: !1 },
                    r = P(() => {
                        (i.get(),
                            n.current
                                ? ((A = void 0), t.next?.(i._snapshot))
                                : (n.current = !0));
                    });
                return {
                    unsubscribe: () => {
                        r.stop();
                    },
                };
            },
            _update(e) {
                let a = A,
                    o = t?.compare ?? Object.is;
                if (n) ((A = i), ++ie, (i.depsTail = void 0));
                else if (e === void 0) return !1;
                n && (i.flags = 5);
                try {
                    let t = i._snapshot,
                        a =
                            typeof e == `function`
                                ? e(t)
                                : e === void 0 && n
                                  ? r(t)
                                  : e;
                    return t === void 0 || !o(t, a)
                        ? ((i._snapshot = a), !0)
                        : !1;
                } finally {
                    ((A = a), n && (i.flags &= -5), M(i));
                }
            },
        };
    return (
        n
            ? ((i.flags = 17),
              (i.get = function () {
                  let e = i.flags;
                  if (e & 16 || (e & 32 && ce(i.deps, i))) {
                      if (i._update()) {
                          let e = i.subs;
                          e !== void 0 && le(e);
                      }
                  } else e & 32 && (i.flags = e & -33);
                  return (A !== void 0 && ae(i, A, ie), i._snapshot);
              }))
            : (i.set = function (e) {
                  if (i._update(e)) {
                      let e = i.subs;
                      e !== void 0 && (se(e), le(e), fe());
                  }
              }),
        i
    );
}
function P(e) {
    let t = () => {
            let t = A;
            ((A = n), ++ie, (n.depsTail = void 0), (n.flags = 6));
            try {
                return e();
            } finally {
                ((A = t), (n.flags &= -5), M(n));
            }
        },
        n = {
            deps: void 0,
            depsTail: void 0,
            subs: void 0,
            subsTail: void 0,
            flags: 6,
            notify() {
                let e = this.flags;
                e & 16 || (e & 32 && ce(this.deps, this))
                    ? t()
                    : (this.flags = 2);
            },
            stop() {
                ((this.flags = 0), (this.depsTail = void 0), M(this));
            },
        };
    return (t(), n);
}
function F(e, t) {
    if (Object.is(e, t)) return !0;
    if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
    if (e instanceof Map && t instanceof Map) {
        if (e.size !== t.size) return !1;
        for (let [n, r] of e)
            if (!t.has(n) || !Object.is(r, t.get(n))) return !1;
        return !0;
    }
    if (e instanceof Set && t instanceof Set) {
        if (e.size !== t.size) return !1;
        for (let n of e) if (!t.has(n)) return !1;
        return !0;
    }
    if (e instanceof Date && t instanceof Date)
        return e.getTime() === t.getTime();
    let n = pe(e);
    if (n.length !== pe(t).length) return !1;
    for (let r = 0; r < n.length; r++)
        if (
            !Object.prototype.hasOwnProperty.call(t, n[r]) ||
            !Object.is(e[n[r]], t[n[r]])
        )
            return !1;
    return !0;
}
function pe(e) {
    return Object.keys(e).concat(Object.getOwnPropertySymbols(e));
}
var me = i();
function he(e, t) {
    return e === t;
}
function ge(e, t = (e) => e, n) {
    let r = n?.compare ?? he,
        i = (0, S.useCallback)(
            (t) => {
                let { unsubscribe: n } = e.subscribe(t);
                return n;
            },
            [e],
        ),
        a = (0, S.useCallback)(() => e.get(), [e]);
    return (0, me.useSyncExternalStoreWithSelector)(i, a, a, t, r);
}
function _e(e) {
    let t = ge(e.source, e.selector, { compare: F });
    return typeof e.children == `function` ? e.children(t) : e.children;
}
function ve(e) {
    let t = e;
    return (
        Object.defineProperty(e, 'state', {
            get() {
                return e.get();
            },
        }),
        `set` in e && (t.setState = e.set.bind(e)),
        t
    );
}
function ye(e) {
    let { createAtom: t, batch: n } = e,
        r = t(0);
    return {
        createOptionsStore: !1,
        wrapExternalAtoms: !1,
        addSubscription: () => {
            throw Error(
                `Feature not supported in current reactivity implementation`,
            );
        },
        unmount: () => {
            throw Error(
                `Feature not supported in current reactivity implementation`,
            );
        },
        schedule: e.schedule ?? ((e) => queueMicrotask(e)),
        batch: n,
        untrack: (e) => e(),
        createReadonlyAtom: (e, n) => {
            let i = n?.compare ?? Object.is,
                a = !1,
                o,
                s = () => {
                    let t = e();
                    return ((a && i(o, t)) || ((o = t), (a = !0)), o);
                },
                c = t(() => (r.get(), s()), { compare: i });
            return { get: s, subscribe: c.subscribe.bind(c) };
        },
        createWritableAtom: (e, n) => t(e, { compare: n?.compare }),
        commit: () => {
            r.set((e) => e + 1);
        },
    };
}
function be(e, t = Object.is) {
    let n = !1,
        r;
    return {
        get: e.get,
        markCommitted: (e) => {
            ((r = e), (n = !0));
        },
        subscribe: (i) =>
            e.subscribe((e) => {
                (n && t(r, e)) || i(e);
            }),
    };
}
function xe() {
    return ye({ createAtom: N, batch: de });
}
function Se(e, t) {
    return typeof e == `function` ? e(t) : e;
}
function I(e) {
    if (Array.isArray(e)) return e.map(I);
    if (e && typeof e == `object`) {
        let t = Object.getPrototypeOf(e);
        if (t !== Object.prototype && t !== null) return e;
        let n = t === null ? L() : {},
            r = Object.keys(e);
        for (let t = 0; t < r.length; t++) {
            let i = r[t];
            Object.defineProperty(n, i, {
                configurable: !0,
                enumerable: !0,
                value: I(e[i]),
                writable: !0,
            });
        }
        return n;
    }
    return e;
}
function Ce(e, t) {
    let n = Object.keys(t),
        r = e;
    for (let e = 0; e < n.length; e++) {
        let i = n[e];
        !i.startsWith(`_memo_`) && i !== `_cellsCache` && (r[i] = t[i]);
    }
    return e;
}
function L() {
    return Object.create(null);
}
function R(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
}
function z(e, t) {
    return (n) => {
        (t.options.atoms?.[e] ?? t.baseAtoms[e]).set((e) => Se(n, e));
    };
}
function we(e) {
    if (typeof e != `object` || !e) return !1;
    if (Array.isArray(e)) return !0;
    let t = Object.getPrototypeOf(e);
    return t === Object.prototype || t === null;
}
function Te(e) {
    return Reflect.ownKeys(e).filter((t) =>
        Object.prototype.propertyIsEnumerable.call(e, t),
    );
}
var Ee = 3;
function De(e, t) {
    return Oe(e, t, Ee);
}
function Oe(e, t, n) {
    if (Object.is(e, t)) return !0;
    if (
        n <= 0 ||
        !we(e) ||
        !we(t) ||
        ((Array.isArray(e) || Array.isArray(t)) &&
            (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length))
    )
        return !1;
    let r = Te(e),
        i = Te(t);
    if (r.length !== i.length) return !1;
    let a = e,
        o = t;
    for (let e = 0; e < r.length; e++) {
        let i = r[e];
        if (
            !Object.prototype.propertyIsEnumerable.call(t, i) ||
            !Oe(a[i], o[i], n - 1)
        )
            return !1;
    }
    return !0;
}
function B(e, t, n, r = De) {
    let i = `on${t.charAt(0).toUpperCase()}${t.slice(1)}Change`,
        a = e.options[i];
    a &&
        a((e) => {
            let t = Se(n, e);
            return r(e, t) ? e : t;
        });
}
function ke(e) {
    return e instanceof Function;
}
function Ae(e, t) {
    let n = [],
        r = (e) => {
            e.forEach((e) => {
                n.push(e);
                let i = t(e);
                i.length && r(i);
            });
        };
    return (r(e), n);
}
var je = ({
    fn: e,
    memoDeps: t,
    onAfterCompare: n,
    onAfterUpdate: r,
    onBeforeCompare: i,
    onBeforeUpdate: a,
}) => {
    let o = [],
        s;
    return (c) => {
        i?.();
        let l = t?.(c),
            u = !l || l.length !== o?.length;
        if (!u && l) {
            for (let e = 0; e < l.length; e++)
                if (l[e] !== o[e]) {
                    u = !0;
                    break;
                }
        }
        return (
            n?.(u), u && ((o = l), a?.(), (s = e(...(l ?? []))), r?.(s)), s
        );
    };
};
function Me(e) {
    let t = !1;
    return () => {
        t ? e() : (t = !0);
    };
}
function Ne({
    feature: e,
    fnName: t,
    objectId: n,
    onAfterUpdate: r,
    table: i,
    ...a
}) {
    let o = {
        onAfterUpdate: r
            ? () => {
                  let { schedule: e, untrack: t } = i._reactivity;
                  e(() => t(() => r()));
              }
            : void 0,
    };
    return je({ ...a, ...o });
}
function Pe(e, t = `_`) {
    let [n, r] = e.replace(t, ` `).split(` `);
    return { fnKey: r, fnName: `${n}.${r}`, parentName: n };
}
function V(e, t, n) {
    for (let [r, { fn: i, memoDeps: a }] of Object.entries(n)) {
        let { fnKey: n, fnName: o } = Pe(r);
        t[n] = a
            ? Ne({ memoDeps: a, fn: i, fnName: o, table: t, feature: e })
            : i;
    }
}
function H(e, t, n, r) {
    for (let [i, { fn: a, memoDeps: o }] of Object.entries(r)) {
        let { fnKey: r, fnName: s } = Pe(i);
        if (o) {
            let i = `_memo_${r}`;
            t[r] = function (...t) {
                if (!this[i]) {
                    let t = this;
                    this[i] = Ne({
                        memoDeps: (e) => o(t, e),
                        fn: (...e) => a(t, ...e),
                        fnName: s,
                        objectId: t.id,
                        table: n,
                        feature: e,
                    });
                }
                return this[i](...t);
            };
        } else
            t[r] = function (...e) {
                return a(this, ...e);
            };
    }
}
function U(e, t, n, ...r) {
    return e[t]?.(...r) ?? n(e, ...r);
}
function Fe(e) {
    return e.row.getValue(e.column.id);
}
function Ie(e) {
    return e.getValue() ?? e.table.options.renderFallbackValue;
}
function Le(e) {
    return {
        table: e.table,
        column: e.column,
        row: e.row,
        cell: e,
        getValue: () => e.getValue(),
        renderValue: () => e.renderValue(),
    };
}
var Re = {
    assignCellPrototype: (e, t) => {
        H(`coreCellsFeature`, e, t, {
            cell_getValue: { fn: (e) => Fe(e) },
            cell_renderValue: { fn: (e) => Ie(e) },
            cell_getContext: { fn: (e) => Le(e), memoDeps: (e) => [e] },
        });
    },
};
function ze(e) {
    if (!e._columnPrototype) {
        e._columnPrototype = { table: e };
        let t = Object.values(e._features);
        for (let n = 0; n < t.length; n++)
            t[n].assignColumnPrototype?.(e._columnPrototype, e);
    }
    return e._columnPrototype;
}
function Be(e, t, n, r) {
    let i = { ...e.getDefaultColumnDef(), ...t },
        a = i.accessorKey,
        o = a === void 0 ? void 0 : String(a),
        s =
            i.id ??
            o?.replaceAll(`.`, `_`) ??
            (typeof i.header == `string` ? i.header : void 0),
        c;
    if (i.accessorFn) c = i.accessorFn;
    else if (a !== void 0) {
        if (typeof a == `string` && a.includes(`.`)) {
            let e = a.split(`.`);
            c = (t) => {
                let n = t;
                for (let t = 0; t < e.length; t++) {
                    let r = e[t];
                    n = n?.[r];
                }
                return n;
            };
        } else c = (e) => e[i.accessorKey];
    }
    if (!s) throw Error();
    let l = ze(e),
        u = Object.create(l);
    ((u.accessorFn = c),
        (u.columnDef = i),
        (u.columns = []),
        (u.depth = n),
        (u.id = `${String(s)}`),
        (u.parent = r));
    let d = e._columnInstanceInitFns;
    for (let e = 0; e < d.length; e++) d[e](u);
    return u;
}
function W(e) {
    return e.getIsVisible?.() ?? !0;
}
function Ve(e) {
    return e.getVisibleLeafColumns?.() ?? e.getAllLeafColumns();
}
function He(e) {
    return e.getVisibleCells?.() ?? e.getAllCells();
}
function Ue(e) {
    return e.getVisibleCellsByColumnId?.() ?? e.getAllCellsByColumnId();
}
function We(e, t) {
    let n = e,
        r = t;
    return n.getOrderColumnsFn?.()(r) ?? n._orderGroupedColumns?.(r) ?? t;
}
function Ge(e, t, n, r) {
    return e._orderByColumnPinning?.(t, n, r) ?? t;
}
function G(e, t) {
    return (
        e.getPinnedVisibleLeafColumns?.(t) ?? (t && t !== `center` ? [] : Ve(e))
    );
}
function Ke(e) {
    return e.getGlobalFilterFn?.();
}
function qe(e) {
    return e.getCanGlobalFilter?.() ?? !1;
}
function Je(e, t) {
    return e._expandRows?.(t) ?? t;
}
function Ye(e) {
    return e.getIsAllParentsExpanded?.() ?? !e.parentId;
}
function Xe(e) {
    e.autoResetExpanded?.();
}
function Ze(e) {
    e.autoResetPageIndex?.();
}
function Qe(e) {
    e.autoResetSorting?.();
}
function $e(e) {
    e.autoResetCellSelection?.();
}
function et(e) {
    return [e, ...e.columns.flatMap((e) => e.getFlatColumns())];
}
function tt(e) {
    if (e.columns.length) {
        let t = e.columns.flatMap((e) => e.getLeafColumns());
        return We(e.table, t);
    }
    return [e];
}
function nt(e) {
    return {
        header: (e) => {
            let t = e.header.column.columnDef;
            return t.accessorKey ? t.accessorKey : t.accessorFn ? t.id : null;
        },
        cell: (e) => e.renderValue()?.toString?.() ?? null,
        ...Object.values(e._features).reduce(
            (e, t) => Object.assign(e, t.getDefaultColumnDef?.()),
            {},
        ),
        ...e.options.defaultColumn,
    };
}
function rt(e, t, n, r = 0) {
    let i = Array(t.length);
    for (let a = 0; a < t.length; a++) {
        if (!(a in t)) continue;
        let o = t[a],
            s = Be(e, o, r, n),
            c = o;
        ((s.columns = c.columns ? rt(e, c.columns, s, r + 1) : []), (i[a] = s));
    }
    return i;
}
function it(e) {
    return rt(e, e.options.columns);
}
function at(e) {
    return e.getAllColumns().flatMap((e) => e.getFlatColumns());
}
function ot(e) {
    let t = L(),
        n = e.getAllFlatColumns();
    for (let e = 0; e < n.length; e++) {
        let r = n[e];
        t[r.id] = r;
    }
    return t;
}
function st(e) {
    return We(
        e,
        e.getAllColumns().flatMap((e) => e.getLeafColumns()),
    );
}
function ct(e) {
    let t = L(),
        n = e.getAllLeafColumns();
    for (let e = 0; e < n.length; e++) {
        let r = n[e];
        t[r.id] = r;
    }
    return t;
}
function lt(e, t) {
    return e.getAllFlatColumnsById()[t];
}
var ut = {
    assignColumnPrototype: (e, t) => {
        H(`coreColumnsFeature`, e, t, {
            column_getFlatColumns: {
                fn: (e) => et(e),
                memoDeps: (e) => [e.table.options.columns],
            },
            column_getLeafColumns: {
                fn: (e) => tt(e),
                memoDeps: (e) => [
                    e.table.atoms.columnOrder?.get(),
                    e.table.atoms.grouping?.get(),
                    e.table.options.columns,
                    e.table.options.groupedColumnMode,
                ],
            },
        });
    },
    constructTableAPIs: (e) => {
        V(`coreColumnsFeature`, e, {
            table_getDefaultColumnDef: {
                fn: () => nt(e),
                memoDeps: () => [e.options.defaultColumn],
            },
            table_getAllColumns: {
                fn: () => it(e),
                memoDeps: () => [e.options.columns],
            },
            table_getAllFlatColumns: {
                fn: () => at(e),
                memoDeps: () => [e.options.columns],
            },
            table_getAllFlatColumnsById: {
                fn: () => ot(e),
                memoDeps: () => [e.options.columns],
            },
            table_getAllLeafColumns: {
                fn: () => st(e),
                memoDeps: () => [
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.columns,
                    e.options.groupedColumnMode,
                ],
            },
            table_getAllLeafColumnsById: {
                fn: () => ct(e),
                memoDeps: () => [e.getAllLeafColumns()],
            },
            table_getColumn: { fn: (t) => lt(e, t) },
        });
    },
};
function dt(e) {
    if (!e._headerPrototype) {
        e._headerPrototype = { table: e };
        let t = Object.values(e._features);
        for (let n = 0; n < t.length; n++)
            t[n].assignHeaderPrototype?.(e._headerPrototype, e);
    }
    return e._headerPrototype;
}
function ft(e, t, n) {
    let r = dt(e),
        i = Object.create(r);
    ((i.colSpan = 0),
        (i.column = t),
        (i.depth = n.depth),
        (i.headerGroup = null),
        (i.id = n.id ?? t.id),
        (i.index = n.index),
        (i.isPlaceholder = !!n.isPlaceholder),
        (i.placeholderId = n.placeholderId),
        (i.rowSpan = 0),
        (i.subHeaders = []));
    let a = e._headerInstanceInitFns;
    for (let e = 0; e < a.length; e++) a[e](i);
    return i;
}
function pt(e, t = 1) {
    let n = t;
    for (let r = 0; r < e.length; r++) {
        let i = e[r];
        W(i) && i.columns.length && (n = Math.max(n, pt(i.columns, t + 1)));
    }
    return n;
}
function mt(e, t) {
    return e ? `${e}_${t}` : String(t);
}
function ht(e, t, n, r) {
    let i = e ?? ``;
    return (
        t && (i = i ? `${i}_${t}` : String(t)),
        n && (i = i ? `${i}_${n}` : n),
        r && (i = i ? `${i}_${r}` : r),
        i
    );
}
function gt(e, t) {
    let n = 0;
    for (let r = 0; r < e.length; r++) e[r].column === t && n++;
    return n;
}
function _t(e, t, n, r, i, a) {
    let o = { depth: t, id: mt(r, t), headers: [] },
        s = [];
    for (let i = 0; i < e.length; i++) {
        if (!(i in e)) continue;
        let a = e[i],
            c = s[s.length - 1],
            l = a.column.depth === o.depth,
            u,
            d = !1;
        if (
            (l && a.column.parent
                ? (u = a.column.parent)
                : ((u = a.column), (d = !0)),
            c && c.column === u)
        )
            c.subHeaders.push(a);
        else {
            let e = ft(n, u, {
                id: ht(r, t, u.id, a.id),
                isPlaceholder: d,
                placeholderId: d ? String(gt(s, u)) : void 0,
                depth: t,
                index: s.length,
            });
            (e.subHeaders.push(a), s.push(e));
        }
        (o.headers.push(a), (a.headerGroup = o));
    }
    for (let e = 0; e < a.length; e++) a[e](o);
    (i.push(o), t > 0 && _t(s, t - 1, n, r, i, a));
}
function vt(e) {
    for (let t = 0; t < e.length; t++) {
        let n = e[t];
        if (!W(n.column)) continue;
        let r = 0;
        if (n.subHeaders.length) {
            vt(n.subHeaders);
            for (let e = 0; e < n.subHeaders.length; e++) {
                let t = n.subHeaders[e];
                W(t.column) && (r += t.colSpan);
            }
        } else r = 1;
        if (
            ((n.colSpan = r),
            n.isPlaceholder &&
                n.subHeaders.length === 1 &&
                n.subHeaders[0].column === n.column)
        ) {
            let e = 1,
                t = n.subHeaders[0];
            for (; t;)
                ((t.rowSpan = 0),
                    e++,
                    (t =
                        t.subHeaders.length === 1 &&
                        t.subHeaders[0].column === n.column
                            ? t.subHeaders[0]
                            : void 0));
            n.rowSpan = e;
        } else n.rowSpan = 1;
    }
}
function yt(e, t, n, r) {
    let i = pt(e),
        a = [],
        o = n._headerGroupInstanceInitFns,
        s = Array(t.length);
    for (let e = 0; e < t.length; e++)
        e in t && (s[e] = ft(n, t[e], { depth: i, index: e }));
    return (_t(s, i - 1, n, r, a, o), a.reverse(), vt(a[0]?.headers ?? []), a);
}
function bt(e, t) {
    for (let n = 0; n < e.subHeaders.length; n++) bt(e.subHeaders[n], t);
    t.push(e);
}
function xt(e) {
    let t = [];
    return (bt(e, t), t);
}
function St(e) {
    return { column: e.column, header: e, table: e.column.table };
}
function Ct(e) {
    return yt(
        e.getAllColumns(),
        Ge(e, Ve(e), (e) => e.id),
        e,
    );
}
function wt(e) {
    return [...e.getHeaderGroups()].reverse();
}
function Tt(e) {
    let t = e.getHeaderGroups(),
        n = [];
    for (let e = 0; e < t.length; e++) {
        let r = t[e].headers;
        for (let e = 0; e < r.length; e++) n.push(r[e]);
    }
    return n;
}
function Et(e) {
    let t = e.getHeaderGroups()[0]?.headers ?? [],
        n = [];
    for (let e = 0; e < t.length; e++) {
        let r = t[e].getLeafHeaders();
        for (let e = 0; e < r.length; e++) n.push(r[e]);
    }
    return n;
}
var Dt = {
    assignHeaderPrototype: (e, t) => {
        H(`coreHeadersFeature`, e, t, {
            header_getLeafHeaders: {
                fn: (e) => xt(e),
                memoDeps: (e) => [e.column.table.options.columns],
            },
            header_getContext: {
                fn: (e) => St(e),
                memoDeps: (e) => [e.column.table.options.columns],
            },
        });
    },
    constructTableAPIs: (e) => {
        V(`coreHeadersFeature`, e, {
            table_getHeaderGroups: {
                fn: () => Ct(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnVisibility?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getFooterGroups: {
                fn: () => wt(e),
                memoDeps: () => [e.getHeaderGroups()],
            },
            table_getFlatHeaders: {
                fn: () => Tt(e),
                memoDeps: () => [e.getHeaderGroups()],
            },
            table_getLeafHeaders: {
                fn: () => Et(e),
                memoDeps: () => [e.getHeaderGroups()],
            },
        });
    },
};
function Ot(e) {
    if (!e._rowPrototype) {
        e._rowPrototype = { table: e };
        let t = Object.values(e._features);
        for (let n = 0; n < t.length; n++)
            t[n].assignRowPrototype?.(e._rowPrototype, e);
    }
    return e._rowPrototype;
}
var kt = (e, t, n, r, i, a, o) => {
    let s = Ot(e),
        c = Object.create(s);
    ((c._displayIndexCache = -1),
        (c._uniqueValuesCache = L()),
        (c._valuesCache = L()),
        (c.depth = i),
        (c.id = t),
        (c.index = r),
        (c.original = n),
        (c.parentId = o),
        (c.subRows = a ?? []));
    let l = e._rowInstanceInitFns;
    for (let e = 0; e < l.length; e++) l[e](c);
    return c;
};
function At() {
    return (e) =>
        Ne({
            feature: `coreRowModelsFeature`,
            table: e,
            fnName: `table.getCoreRowModel`,
            memoDeps: () => [e.options.data],
            fn: () => Mt(e, e.options.data),
            onAfterUpdate: Me(() => {
                (Xe(e), Ze(e), Qe(e), $e(e));
            }),
        });
}
function jt(e, t, n, r = 0, i) {
    let a = [];
    for (let o = 0; o < n.length; o++) {
        let s = n[o],
            c = kt(e, e.getRowId(s, o, i), s, o, r, void 0, i?.id);
        (t.flatRows.push(c),
            (t.rowsById[c.id] = c),
            a.push(c),
            e.options.getSubRows &&
                ((c.originalSubRows = e.options.getSubRows(s, o)),
                c.originalSubRows?.length &&
                    (c.subRows = jt(e, t, c.originalSubRows, r + 1, c))));
    }
    return a;
}
function Mt(e, t) {
    let n = { rows: [], flatRows: [], rowsById: L() };
    return ((n.rows = jt(e, n, t)), n);
}
function Nt(e) {
    return (
        e._rowModels.coreRowModel ||
            (e._rowModels.coreRowModel =
                e.options.features.coreRowModel?.(e) ?? At()(e)),
        e._rowModels.coreRowModel()
    );
}
function Pt(e) {
    return e.getCoreRowModel();
}
function Ft(e) {
    return (
        e._rowModels.filteredRowModel ||
            (e._rowModels.filteredRowModel =
                e.options.features.filteredRowModel?.(e)),
        e.options.manualFiltering || !e._rowModels.filteredRowModel
            ? e.getPreFilteredRowModel()
            : e._rowModels.filteredRowModel()
    );
}
function It(e) {
    return e.getFilteredRowModel();
}
function Lt(e) {
    return (
        e._rowModels.groupedRowModel ||
            (e._rowModels.groupedRowModel =
                e.options.features.groupedRowModel?.(e)),
        e.options.manualGrouping || !e._rowModels.groupedRowModel
            ? e.getPreGroupedRowModel()
            : e._rowModels.groupedRowModel()
    );
}
function Rt(e) {
    return e.getGroupedRowModel();
}
function zt(e) {
    return (
        e._rowModels.sortedRowModel ||
            (e._rowModels.sortedRowModel =
                e.options.features.sortedRowModel?.(e)),
        e.options.manualSorting || !e._rowModels.sortedRowModel
            ? e.getPreSortedRowModel()
            : e._rowModels.sortedRowModel()
    );
}
function Bt(e) {
    return e.getSortedRowModel();
}
function Vt(e) {
    return (
        e._rowModels.expandedRowModel ||
            (e._rowModels.expandedRowModel =
                e.options.features.expandedRowModel?.(e)),
        e.options.manualExpanding || !e._rowModels.expandedRowModel
            ? e.getPreExpandedRowModel()
            : e._rowModels.expandedRowModel()
    );
}
function Ht(e) {
    return e.getExpandedRowModel();
}
function Ut(e) {
    return (
        e._rowModels.paginatedRowModel ||
            (e._rowModels.paginatedRowModel =
                e.options.features.paginatedRowModel?.(e)),
        e.options.manualPagination || !e._rowModels.paginatedRowModel
            ? e.getPrePaginatedRowModel()
            : e._rowModels.paginatedRowModel()
    );
}
function Wt(e) {
    return e.getPaginatedRowModel();
}
var Gt = {
    constructTableAPIs: (e) => {
        V(`coreRowModelsFeature`, e, {
            table_getCoreRowModel: { fn: () => Nt(e) },
            table_getPreFilteredRowModel: { fn: () => Pt(e) },
            table_getFilteredRowModel: { fn: () => Ft(e) },
            table_getPreGroupedRowModel: { fn: () => It(e) },
            table_getGroupedRowModel: { fn: () => Lt(e) },
            table_getPreSortedRowModel: { fn: () => Rt(e) },
            table_getSortedRowModel: { fn: () => zt(e) },
            table_getPreExpandedRowModel: { fn: () => Bt(e) },
            table_getExpandedRowModel: { fn: () => Vt(e) },
            table_getPrePaginatedRowModel: { fn: () => Ht(e) },
            table_getPaginatedRowModel: { fn: () => Ut(e) },
            table_getRowModel: { fn: () => Wt(e) },
        });
    },
};
function Kt(e) {
    if (!e._cellPrototype) {
        e._cellPrototype = { table: e };
        let t = Object.values(e._features);
        for (let n = 0; n < t.length; n++)
            t[n].assignCellPrototype?.(e._cellPrototype, e);
    }
    return e._cellPrototype;
}
function qt(e, t, n) {
    let r = Kt(n),
        i = Object.create(r);
    ((i.column = e), (i.id = `${t.id}_${e.id}`), (i.row = t));
    let a = n._cellInstanceInitFns;
    for (let e = 0; e < a.length; e++) a[e](i);
    return i;
}
function Jt(e) {
    let t = e.table.getRowsInDisplayOrder(),
        n = e._displayIndexCache;
    return t[n] === e ? n : -1;
}
function Yt(e) {
    let t = e.getPrePaginatedRowModel(),
        n = e.options.paginateExpandedRows === !1 ? Je(e, t).rows : t.rows;
    for (let e = 0; e < n.length; e++) n[e]._displayIndexCache = e;
    return n;
}
function Xt(e, t) {
    if (R(e._valuesCache, t)) return e._valuesCache[t];
    let n = e.table.getColumn(t);
    if (n?.accessorFn)
        return (
            (e._valuesCache[t] = n.accessorFn(e.original, e.index)),
            e._valuesCache[t]
        );
}
function Zt(e, t) {
    if (R(e._uniqueValuesCache, t)) return e._uniqueValuesCache[t];
    let n = e.table.getColumn(t);
    if (n?.accessorFn)
        return n.columnDef.getUniqueValues
            ? ((e._uniqueValuesCache[t] = n.columnDef.getUniqueValues(
                  e.original,
                  e.index,
              )),
              e._uniqueValuesCache[t])
            : ((e._uniqueValuesCache[t] = [e.getValue(t)]),
              e._uniqueValuesCache[t]);
}
function Qt(e, t) {
    return e.getValue(t) ?? e.table.options.renderFallbackValue;
}
function $t(e) {
    return Ae(e.subRows, (e) => e.subRows);
}
function en(e) {
    let t = e.getCoreRowModel().flatRows,
        n = 0;
    for (let e = 0; e < t.length; e++) n = Math.max(n, t[e].depth);
    return n;
}
function tn(e) {
    if (e.parentId)
        return (
            e.table.getCoreRowModel().rowsById[e.parentId] ??
            e.table.getRow(e.parentId, !0)
        );
}
function nn(e) {
    let t = [],
        n = e;
    for (;;) {
        let e = n.getParentRow();
        if (!e) break;
        (t.push(e), (n = e));
    }
    return t.reverse();
}
function rn(e) {
    let t = e.table.getAllLeafColumns(),
        n = e._cellsCache;
    n ||= e._cellsCache = new WeakMap();
    let r = Array(t.length);
    for (let i = 0; i < t.length; i++) {
        let a = t[i],
            o = n.get(a);
        (o || ((o = qt(a, e, e.table)), n.set(a, o)), (r[i] = o));
    }
    return r;
}
function an(e) {
    let t = L(),
        n = e.getAllCells();
    for (let e = 0; e < n.length; e++) {
        let r = n[e];
        t[r.column.id] = r;
    }
    return t;
}
function on(e, t, n, r) {
    return t.options.getRowId?.(e, n, r) ?? (r ? `${r.id}.${n}` : String(n));
}
function sn(e, t, n) {
    let r = (n ? e.getPrePaginatedRowModel() : e.getRowModel()).rowsById[t];
    if (!r && ((r = e.getCoreRowModel().rowsById[t]), !r)) throw Error();
    return r;
}
var cn = {
    assignRowPrototype: (e, t) => {
        H(`coreRowsFeature`, e, t, {
            row_getDisplayIndex: { fn: (e) => Jt(e) },
            row_getAllCellsByColumnId: {
                fn: (e) => an(e),
                memoDeps: (e) => [e.getAllCells()],
            },
            row_getAllCells: {
                fn: (e) => rn(e),
                memoDeps: (e) => [e.table.getAllLeafColumns()],
            },
            row_getLeafRows: { fn: (e) => $t(e), memoDeps: (e) => [e.subRows] },
            row_getParentRow: { fn: (e) => tn(e) },
            row_getParentRows: { fn: (e) => nn(e) },
            row_getUniqueValues: { fn: (e, t) => Zt(e, t) },
            row_getValue: { fn: (e, t) => Xt(e, t) },
            row_renderValue: { fn: (e, t) => Qt(e, t) },
        });
    },
    constructTableAPIs: (e) => {
        V(`coreRowsFeature`, e, {
            table_getRowsInDisplayOrder: {
                fn: () => Yt(e),
                memoDeps: () => [
                    e.getPrePaginatedRowModel().rows,
                    e.options.paginateExpandedRows,
                    e.options.paginateExpandedRows === !1
                        ? e.atoms.expanded?.get()
                        : void 0,
                ],
            },
            table_getRowId: { fn: (t, n, r) => on(t, e, n, r) },
            table_getRow: { fn: (t, n) => sn(e, t, n) },
            table_getMaxSubRowDepth: {
                fn: () => en(e),
                memoDeps: () => [e.getCoreRowModel()],
            },
        });
    },
};
function ln(e, t, n = (e, t) => e === t) {
    let r = t === void 0 ? e.options.state : t;
    e._reactivity.batch(() => {
        if (r)
            for (let t in r) {
                let i = e.baseAtoms[t];
                if (!i) continue;
                let a = r[t],
                    o = a === void 0 ? e.initialState[t] : a;
                n(
                    e._reactivity.untrack(() => i.get()),
                    o,
                ) || i.set(() => o);
            }
    });
}
function un(e, t, n = (e, t) => e === t) {
    e._reactivity.batch(() => {
        (ln(e, t, n), e._reactivity.commit?.());
    });
}
function dn(e) {
    let t = I(e.initialState);
    e._reactivity.batch(() => {
        let n = Object.keys(t);
        for (let r = 0; r < n.length; r++) {
            let i = n[r];
            e.baseAtoms[i].set(t[i]);
        }
    });
    let n = Object.values(e._features);
    for (let t = 0; t < n.length; t++) n[t].resetTableInstanceData?.(e);
}
function fn(e, t) {
    let { features: n, atoms: r, initialState: i } = e.options;
    if (!e.options.mergeOptions)
        return { ...e.options, ...t, features: n, atoms: r, initialState: i };
    let a = e.options.mergeOptions(e.options, t),
        o = { ...Object.getOwnPropertyDescriptors(a) };
    return Object.defineProperties(Object.create(Object.getPrototypeOf(a)), {
        ...o,
        features: { value: n, enumerable: !0, configurable: !0, writable: !0 },
        atoms: { value: r, enumerable: !0, configurable: !0, writable: !0 },
        initialState: {
            value: i,
            enumerable: !0,
            configurable: !0,
            writable: !0,
        },
    });
}
function pn(e, t, n) {
    let r = fn(e, Se(t, e.options));
    (e.optionsStore ? e.optionsStore.set(() => r) : (e.options = r),
        n?.syncExternalState !== !1 && un(e, r.state ?? null));
}
var mn = {
    coreCellsFeature: Re,
    coreColumnsFeature: ut,
    coreHeadersFeature: Dt,
    coreRowModelsFeature: Gt,
    coreRowsFeature: cn,
    coreTablesFeature: {
        constructTableAPIs: (e) => {
            V(`coreTablesFeature`, e, {
                table_reset: { fn: () => dn(e) },
                table_setOptions: { fn: (t) => pn(e, t) },
            });
        },
    },
};
function hn(e) {
    return e;
}
function gn(e, t = {}) {
    return (
        Object.values(e).forEach((e) => {
            t = e.getInitialState?.(t) ?? t;
        }),
        I(t)
    );
}
function _n(e) {
    let t = e.features.coreReactivityFeature,
        {
            aggregationFns: n,
            columnMeta: r,
            coreRowModel: i,
            expandedRowModel: a,
            facetedMinMaxValues: o,
            facetedRowModel: s,
            facetedUniqueValues: c,
            filterFns: l,
            filterMeta: u,
            filteredRowModel: d,
            groupedRowModel: f,
            paginatedRowModel: p,
            sortFns: m,
            sortedRowModel: h,
            tableMeta: g,
            ..._
        } = e.features,
        v = {
            _cellInstanceInitFns: [],
            _columnInstanceInitFns: [],
            _features: { ...mn, ..._ },
            _headerGroupInstanceInitFns: [],
            _headerInstanceInitFns: [],
            _reactivity: t,
            _rowInstanceInitFns: [],
            _rowModelFns: { aggregationFns: n, filterFns: l, sortFns: m },
            _rowModels: {},
            atoms: {},
            baseAtoms: {},
        },
        y = Object.values(v._features),
        b = {
            ...y.reduce(
                (e, t) => Object.assign(e, t.getDefaultTableOptions?.(v)),
                {},
            ),
            ...e,
        };
    if (t.wrapExternalAtoms && b.atoms)
        for (let [e, n] of Object.entries(b.atoms)) {
            let r = n,
                i = t.createWritableAtom(r.get(), {
                    debugName: `externalAtom/${e}`,
                });
            b.atoms[e] = i;
            let a = !1,
                o = r.subscribe((e) => {
                    a || i.set(e);
                }),
                s = i.subscribe((e) => {
                    ((a = !0), r.set(e), (a = !1));
                });
            (t.addSubscription(o), t.addSubscription(s));
        }
    (t.createOptionsStore
        ? ((v.optionsStore = t.createWritableAtom(b, {
              debugName: `table/optionsStore`,
          })),
          Object.defineProperty(v, 'options', {
              configurable: !0,
              enumerable: !0,
              get() {
                  return v.optionsStore.get();
              },
              set(e) {
                  v.optionsStore.set(() => e);
              },
          }))
        : (v.options = b),
        (v.initialState = gn(v._features, v.options.initialState)));
    let ee = Object.keys(v.initialState);
    for (let e = 0; e < ee.length; e++) {
        let n = ee[e];
        ((v.baseAtoms[n] = t.createWritableAtom(v.initialState[n], {
            debugName: `table/baseAtoms/${n}`,
        })),
            (v.atoms[n] = t.createReadonlyAtom(
                () => {
                    let e = v.options,
                        t = e.atoms?.[n],
                        r = t ? t.get() : v.baseAtoms[n].get();
                    if (t) return r;
                    let i = e.state;
                    if (i && R(i, n)) {
                        let e = i[n];
                        return e === void 0 ? v.initialState[n] : e;
                    }
                    return r;
                },
                { debugName: `table/atoms/${n}` },
            )));
    }
    (ln(v),
        (v.store = ve(
            t.createReadonlyAtom(
                () => {
                    let e = {};
                    for (let t = 0; t < ee.length; t++) {
                        let n = ee[t];
                        e[n] = v.atoms[n].get();
                    }
                    return e;
                },
                { compare: F, debugName: `table/store` },
            ),
        )));
    for (let e = 0; e < y.length; e++) {
        let t = y[e];
        (t.initTableInstanceData?.(v),
            t.initCellInstanceData &&
                v._cellInstanceInitFns.push(t.initCellInstanceData.bind(t)),
            t.initColumnInstanceData &&
                v._columnInstanceInitFns.push(t.initColumnInstanceData.bind(t)),
            t.initHeaderGroupInstanceData &&
                v._headerGroupInstanceInitFns.push(
                    t.initHeaderGroupInstanceData.bind(t),
                ),
            t.initHeaderInstanceData &&
                v._headerInstanceInitFns.push(t.initHeaderInstanceData.bind(t)),
            t.initRowInstanceData &&
                v._rowInstanceInitFns.push(t.initRowInstanceData.bind(t)),
            t.constructTableAPIs?.(v));
    }
    return v;
}
function vn(e, t) {
    return (
        e.minRowIndex - t.minRowIndex ||
        e.minColumnIndex - t.minColumnIndex ||
        e.maxRowIndex - t.maxRowIndex ||
        e.maxColumnIndex - t.maxColumnIndex
    );
}
function yn(e, t) {
    let n = {
        minRowIndex: Math.max(e.minRowIndex, t.minRowIndex),
        maxRowIndex: Math.min(e.maxRowIndex, t.maxRowIndex),
        minColumnIndex: Math.max(e.minColumnIndex, t.minColumnIndex),
        maxColumnIndex: Math.min(e.maxColumnIndex, t.maxColumnIndex),
    };
    return n.minRowIndex <= n.maxRowIndex &&
        n.minColumnIndex <= n.maxColumnIndex
        ? n
        : void 0;
}
function bn(e, t) {
    let n = yn(e, t);
    if (!n) return [e];
    let r = [];
    return (
        e.minRowIndex < n.minRowIndex &&
            r.push({ ...e, maxRowIndex: n.minRowIndex - 1 }),
        n.maxRowIndex < e.maxRowIndex &&
            r.push({ ...e, minRowIndex: n.maxRowIndex + 1 }),
        e.minColumnIndex < n.minColumnIndex &&
            r.push({
                minRowIndex: n.minRowIndex,
                maxRowIndex: n.maxRowIndex,
                minColumnIndex: e.minColumnIndex,
                maxColumnIndex: n.minColumnIndex - 1,
            }),
        n.maxColumnIndex < e.maxColumnIndex &&
            r.push({
                minRowIndex: n.minRowIndex,
                maxRowIndex: n.maxRowIndex,
                minColumnIndex: n.maxColumnIndex + 1,
                maxColumnIndex: e.maxColumnIndex,
            }),
        r
    );
}
function xn(e, t) {
    if (
        e.minRowIndex === t.minRowIndex &&
        e.maxRowIndex === t.maxRowIndex &&
        (e.maxColumnIndex + 1 === t.minColumnIndex ||
            t.maxColumnIndex + 1 === e.minColumnIndex)
    )
        return {
            minRowIndex: e.minRowIndex,
            maxRowIndex: e.maxRowIndex,
            minColumnIndex: Math.min(e.minColumnIndex, t.minColumnIndex),
            maxColumnIndex: Math.max(e.maxColumnIndex, t.maxColumnIndex),
        };
    if (
        e.minColumnIndex === t.minColumnIndex &&
        e.maxColumnIndex === t.maxColumnIndex &&
        (e.maxRowIndex + 1 === t.minRowIndex ||
            t.maxRowIndex + 1 === e.minRowIndex)
    )
        return {
            minRowIndex: Math.min(e.minRowIndex, t.minRowIndex),
            maxRowIndex: Math.max(e.maxRowIndex, t.maxRowIndex),
            minColumnIndex: e.minColumnIndex,
            maxColumnIndex: e.maxColumnIndex,
        };
}
function Sn(e) {
    let t = e.slice();
    for (let e = 0; e < t.length; e++)
        for (let n = e + 1; n < t.length; n++) {
            let r = xn(t[e], t[n]);
            if (r) {
                (t.splice(n, 1), (t[e] = r), (e = -1));
                break;
            }
        }
    return t.sort(vn);
}
function Cn(e, t) {
    let n = [t];
    for (let t of e)
        if (((n = n.flatMap((e) => bn(e, t))), !n.length)) return e.slice();
    return Sn([...e, ...n]);
}
function wn(e, t) {
    let n = e,
        r = !0;
    for (; r;) {
        r = !1;
        for (let e of t) {
            if (!yn(n, e)) continue;
            let t = {
                minRowIndex: Math.min(n.minRowIndex, e.minRowIndex),
                maxRowIndex: Math.max(n.maxRowIndex, e.maxRowIndex),
                minColumnIndex: Math.min(n.minColumnIndex, e.minColumnIndex),
                maxColumnIndex: Math.max(n.maxColumnIndex, e.maxColumnIndex),
            };
            (t.minRowIndex !== n.minRowIndex ||
                t.maxRowIndex !== n.maxRowIndex ||
                t.minColumnIndex !== n.minColumnIndex ||
                t.maxColumnIndex !== n.maxColumnIndex) &&
                ((n = t), (r = !0));
        }
    }
    return n;
}
function Tn(e) {
    let t = [];
    for (let n of e) {
        let e = {
            minRowIndex: n.minRowIndex,
            maxRowIndex: n.maxRowIndex,
            minColumnIndex: n.minColumnIndex,
            maxColumnIndex: n.maxColumnIndex,
        };
        t =
            n.operation === `exclude`
                ? Sn(t.flatMap((t) => bn(t, e)))
                : Cn(t, e);
    }
    return t.sort(vn);
}
function En() {
    return [];
}
function Dn(e, t) {
    e.options.onCellSelectionChange?.(t);
}
function On(e, t) {
    B(e, `cellSelection`, t ? En() : (I(e.initialState.cellSelection) ?? En()));
}
function kn(e) {
    e.atoms.cellSelection &&
        (e.options.autoResetAll ?? e.options.autoResetCellSelection ?? !0) &&
        e._reactivity.schedule(() => On(e));
}
function An(e) {
    return Ge(e, Ve(e), (e) => e.id);
}
function jn(e) {
    let t = An(e),
        n = L();
    for (let e = 0; e < t.length; e++) n[t[e].id] = e;
    return n;
}
var Mn = [];
function Nn(e) {
    return e.getCellSpanIndex?.();
}
function Pn(e) {
    let t = Nn(e);
    if (!t) return Mn;
    let n = U(e, `getCellSelectionColumnIndexes`, jn),
        r = [];
    for (let e in t.rowSpans) {
        let i = n[e];
        if (i === void 0) continue;
        let a = t.rowSpans[e],
            o = t.columnIndexes[e];
        for (let e = 0; e < a.length; e++) {
            let n = a[e];
            if (n <= 1) continue;
            let s = t.rows[e].getDisplayIndex(),
                c = t.rows[e + n - 1].getDisplayIndex();
            if (s < 0 || c - s !== n - 1) continue;
            let l = o === void 0 ? 1 : Math.max(t.colSpans[e]?.[o] ?? 1, 1);
            r.push({
                minRowIndex: s,
                maxRowIndex: c,
                minColumnIndex: i,
                maxColumnIndex: i + l - 1,
            });
        }
    }
    if (t.colSpans.length) {
        let e = [];
        for (let n in t.columnIndexes) e[t.columnIndexes[n]] = n;
        for (let i = 0; i < t.colSpans.length; i++) {
            let a = t.colSpans[i];
            if (!a) continue;
            let o = t.rows[i]?.getDisplayIndex() ?? -1;
            if (!(o < 0))
                for (let s = 0; s < a.length; s++) {
                    let c = a[s];
                    if (c <= 1) continue;
                    let l = e[s];
                    if (l === void 0) continue;
                    let u = t.rowSpans[l];
                    if (u && u[i] !== 1) continue;
                    let d = n[l];
                    d !== void 0 &&
                        r.push({
                            minRowIndex: o,
                            maxRowIndex: o,
                            minColumnIndex: d,
                            maxColumnIndex: d + c - 1,
                        });
                }
        }
    }
    return r;
}
function Fn(e, t, n) {
    for (let r = 0; r < e.length; r++) {
        let i = e[r];
        if (
            t >= i.minRowIndex &&
            t <= i.maxRowIndex &&
            n >= i.minColumnIndex &&
            n <= i.maxColumnIndex
        )
            return i;
    }
}
function In(e, t, n) {
    let r =
        e.getPrePaginatedRowModel().rowsById[n] ??
        e.getCoreRowModel().rowsById[n];
    if (!r) return -1;
    let i = r.getDisplayIndex();
    return i < 0 || i >= t.length || t[i]?.id !== n ? -1 : i;
}
function K(e) {
    let t = e.atoms.cellSelection?.get();
    if (!t?.length) return [];
    let n = e.getRowsInDisplayOrder(),
        r = U(e, `getCellSelectionColumnIndexes`, jn),
        i = [];
    for (let a = 0; a < t.length; a++) {
        let o = t[a],
            s = In(e, n, o.anchorRowId),
            c = In(e, n, o.focusRowId),
            l = r[o.anchorColumnId] ?? -1,
            u = r[o.focusColumnId] ?? -1;
        s < 0 ||
            c < 0 ||
            l < 0 ||
            u < 0 ||
            i.push({
                minRowIndex: Math.min(s, c),
                maxRowIndex: Math.max(s, c),
                minColumnIndex: Math.min(l, u),
                maxColumnIndex: Math.max(l, u),
                operation: o.operation ?? `include`,
            });
    }
    let a = U(e, `getCellSelectionMergeBounds`, Pn);
    if (a.length)
        for (let e = 0; e < i.length; e++) {
            let t = i[e],
                n = wn(t, a);
            ((t.minRowIndex = n.minRowIndex),
                (t.maxRowIndex = n.maxRowIndex),
                (t.minColumnIndex = n.minColumnIndex),
                (t.maxColumnIndex = n.maxColumnIndex));
        }
    return Tn(i);
}
function Ln(e, t, n) {
    for (let r = 0; r < e.length; r++) {
        let i = e[r];
        if (
            t >= i.minRowIndex &&
            t <= i.maxRowIndex &&
            n >= i.minColumnIndex &&
            n <= i.maxColumnIndex
        )
            return !0;
    }
    return !1;
}
function Rn(e) {
    if (e.column.columnDef.enableCellSelection === !1) return !1;
    let t = e.table.options.enableCellSelection;
    return typeof t == `function` ? t(e) : (t ?? !0);
}
function zn(e) {
    let t = e.table,
        n = U(t, `getCellSelectionBounds`, K);
    if (!n.length || !U(e, `getCanSelect`, Rn)) return null;
    let r = e.row.getDisplayIndex();
    if (r < 0) return null;
    let i = U(t, `getCellSelectionColumnIndexes`, jn)[e.column.id] ?? -1;
    return i < 0 ? null : { bounds: n, rowIndex: r, columnIndex: i };
}
function Bn(e) {
    let t = zn(e);
    return t ? Ln(t.bounds, t.rowIndex, t.columnIndex) : !1;
}
function Vn(e) {
    let t = e.table.atoms.cellSelection?.get(),
        n = t?.[t.length - 1];
    return n
        ? n.anchorRowId === e.row.id && n.anchorColumnId === e.column.id
        : !1;
}
function Hn(e) {
    return U(e, `getIsFocused`, Vn) ? 0 : -1;
}
function Un(e) {
    let t = { top: !1, right: !1, bottom: !1, left: !1 },
        n = zn(e);
    if (!n) return t;
    let { bounds: r, rowIndex: i, columnIndex: a } = n;
    if (!Ln(r, i, a)) return t;
    let o = U(e.table, `getCellSelectionMergeBounds`, Pn),
        s = o.length ? Fn(o, i, a) : void 0;
    return s
        ? {
              top: Wn(
                  r,
                  s.minRowIndex - 1,
                  s.minColumnIndex,
                  s.maxColumnIndex,
                  !0,
              ),
              right: Wn(
                  r,
                  s.maxColumnIndex + 1,
                  s.minRowIndex,
                  s.maxRowIndex,
                  !1,
              ),
              bottom: Wn(
                  r,
                  s.maxRowIndex + 1,
                  s.minColumnIndex,
                  s.maxColumnIndex,
                  !0,
              ),
              left: Wn(
                  r,
                  s.minColumnIndex - 1,
                  s.minRowIndex,
                  s.maxRowIndex,
                  !1,
              ),
          }
        : {
              top: !Ln(r, i - 1, a),
              right: !Ln(r, i, a + 1),
              bottom: !Ln(r, i + 1, a),
              left: !Ln(r, i, a - 1),
          };
}
function Wn(e, t, n, r, i) {
    for (let a = n; a <= r; a++) if (!Ln(e, i ? t : a, i ? a : t)) return !0;
    return !1;
}
function Gn(e) {
    let t = e.atoms.cellSelection?.get(),
        n = t?.[t.length - 1];
    if (n)
        return (
            e.getPrePaginatedRowModel().rowsById[n.anchorRowId] ??
            e.getCoreRowModel().rowsById[n.anchorRowId]
        )?.getAllCellsByColumnId()[n.anchorColumnId];
}
function Kn(e, t, n) {
    qn(e, {
        anchorRowId: t,
        anchorColumnId: n,
        focusRowId: t,
        focusColumnId: n,
    });
}
function qn(e, t, n) {
    let r = n?.mode ?? (n?.additive ? `include` : `replace`),
        { operation: i, ...a } = t,
        o = r === `exclude` ? { ...a, operation: `exclude` } : a;
    Dn(e, (e) => (r === `replace` ? [o] : [...e, o]));
}
function Jn(e) {
    let t = An(e);
    return e.options.enableCellSelection === !1
        ? []
        : t.filter((e) => e.columnDef.enableCellSelection !== !1);
}
function Yn(e) {
    let t = e.getRowsInDisplayOrder(),
        n = Jn(e);
    t.length &&
        n.length &&
        qn(e, {
            anchorRowId: t[0].id,
            anchorColumnId: n[0].id,
            focusRowId: t[t.length - 1].id,
            focusColumnId: n[n.length - 1].id,
        });
}
function Xn(e) {
    switch (e) {
        case `up`:
            return { rowDelta: -1, columnDelta: 0 };
        case `down`:
            return { rowDelta: 1, columnDelta: 0 };
        case `left`:
            return { rowDelta: 0, columnDelta: -1 };
        default:
            return { rowDelta: 0, columnDelta: 1 };
    }
}
function Zn(e, t, n, r) {
    let i = e.getRowModel().rows,
        a = An(e);
    if (!i.length || !a.length) return null;
    let { rowDelta: o, columnDelta: s } = Xn(r),
        c = i.findIndex((e) => e.id === t),
        l = a.findIndex((e) => e.id === n);
    if (c < 0 || l < 0) return null;
    let u = U(e, `getCellSelectionMergeBounds`, Pn),
        d = i[c].getDisplayIndex(),
        f = l;
    if (u.length) {
        let e = Fn(u, c, l);
        e &&
            (o > 0 && (d = e.maxRowIndex),
            o < 0 && (d = e.minRowIndex),
            s > 0 && (f = e.maxColumnIndex),
            s < 0 && (f = e.minColumnIndex));
    }
    let p = c + o;
    if (o && d !== i[c].getDisplayIndex()) {
        let e = i.findIndex((e) => e.getDisplayIndex() === d);
        if (e < 0) return null;
        p = e + o;
    }
    if (p < 0 || p >= i.length) return null;
    let m = new Set(Jn(e).map((e) => e.id));
    if (!m.size) return null;
    let h = f;
    if (s)
        do h += s;
        while (h >= 0 && h < a.length && !m.has(a[h].id));
    else if (!m.has(n))
        for (let e = 1; e < a.length; e++) {
            let t = a[l - e],
                n = a[l + e];
            if (t && m.has(t.id)) {
                h = l - e;
                break;
            }
            if (n && m.has(n.id)) {
                h = l + e;
                break;
            }
        }
    if (h < 0 || h >= a.length || !m.has(a[h].id)) return null;
    let g = p,
        _ = h;
    if (u.length) {
        let e = Fn(u, i[p].getDisplayIndex(), h);
        if (e) {
            if (
                ((g = i.findIndex(
                    (t) => t.getDisplayIndex() === e.minRowIndex,
                )),
                g < 0)
            )
                return null;
            _ = e.minColumnIndex;
        }
    }
    let v = i[g],
        y = a[_];
    return !v || !y ? null : { rowId: v.id, columnId: y.id };
}
function Qn(e, t) {
    let n = e.atoms.cellSelection?.get(),
        r = n?.[n.length - 1];
    if (!r) {
        let t = e.getRowModel().rows,
            n = Jn(e);
        if (!t.length || !n.length) return;
        Kn(e, t[0].id, n[0].id);
        return;
    }
    let i = Zn(e, r.anchorRowId, r.anchorColumnId, t);
    i && Kn(e, i.rowId, i.columnId);
}
function $n(e, t) {
    let n = e.atoms.cellSelection?.get(),
        r = n?.[n.length - 1];
    if (!r) {
        Qn(e, t);
        return;
    }
    let i = Zn(e, r.focusRowId, r.focusColumnId, t);
    i &&
        Dn(e, (e) => {
            if (!e.length) return e;
            let t = e.slice(0, -1);
            return (
                t.push({
                    ...e[e.length - 1],
                    focusRowId: i.rowId,
                    focusColumnId: i.columnId,
                }),
                t
            );
        });
}
function er(e, t, n = !1) {
    let r = U(e, `getCellSelectionBounds`, K);
    if (!r.length) return;
    let i = e.getRowsInDisplayOrder(),
        a = An(e);
    for (let e = 0; e < r.length; e++) {
        let o = r[e];
        for (let r = o.minRowIndex; r <= o.maxRowIndex; r++) {
            let s = i[r];
            if (!s) continue;
            let c = s.getAllCellsByColumnId();
            for (let i = o.minColumnIndex; i <= o.maxColumnIndex; i++) {
                let s = a[i];
                if (!s) continue;
                let l = c[s.id];
                l &&
                    U(l, `getCanSelect`, Rn) &&
                    ((n && l.getIsCovered?.()) ||
                        t(l, e, r - o.minRowIndex, i - o.minColumnIndex));
            }
        }
    }
}
function tr(e) {
    let t = [],
        n = new Set();
    return (
        er(
            e,
            (e) => {
                n.has(e.id) || (n.add(e.id), t.push(e.id));
            },
            !0,
        ),
        t
    );
}
function nr(e) {
    let t = [];
    return (
        er(e, (e, n, r) => {
            let i = (t[n] ??= []);
            (i[r] ??= []).push(e.getValue());
        }),
        t
    );
}
function rr(e) {
    if (e.options.enableCellSelection === !1) return 0;
    let t = U(e, `getCellSelectionBounds`, K);
    if (!t.length) return 0;
    let n = U(e, `getCellSelectionMergeBounds`, Pn);
    if (typeof e.options.enableCellSelection == `function` || n.length) {
        let t = new Set();
        return (er(e, (e) => t.add(e.id), !0), t.size);
    }
    let r = An(e),
        i = 0;
    for (let e of t) {
        let t = 0;
        for (let n = e.minColumnIndex; n <= e.maxColumnIndex; n++) {
            let e = r[n];
            e && e.columnDef.enableCellSelection !== !1 && t++;
        }
        i += (e.maxRowIndex - e.minRowIndex + 1) * t;
    }
    return i;
}
function ir(e) {
    let t = U(e, `getCellSelectionBounds`, K);
    if (!t.length) return [];
    let n = e.getRowsInDisplayOrder(),
        r = new Set(),
        i = [];
    for (let e = 0; e < t.length; e++) {
        let a = t[e];
        for (let e = a.minRowIndex; e <= a.maxRowIndex; e++) {
            let t = n[e];
            t && !r.has(t.id) && (r.add(t.id), i.push(t.id));
        }
    }
    return i;
}
function ar(e) {
    let t = U(e, `getCellSelectionBounds`, K);
    if (!t.length) return [];
    let n = An(e),
        r = new Set(),
        i = [];
    for (let e = 0; e < t.length; e++) {
        let a = t[e];
        for (let e = a.minColumnIndex; e <= a.maxColumnIndex; e++) {
            let t = n[e];
            t &&
                !r.has(t.id) &&
                t.columnDef.enableCellSelection !== !1 &&
                (r.add(t.id), i.push(t.id));
        }
    }
    return i;
}
function or(e, t) {
    let n = Rn(e);
    return (r) => {
        if (!n) return;
        let i = e.table,
            a = i.options,
            o = t ?? (typeof document < `u` ? document : null),
            s =
                a.enableCellRangeSelection !== !1 &&
                (a.isCellRangeSelectionEvent?.(r) ?? !1),
            c =
                a.enableMultiCellRangeSelection !== !1 &&
                (a.isMultiCellRangeSelectionEvent?.(r) ?? !1);
        if (
            a.enableCellSelectionDrag !== !1 &&
            a.enableCellRangeSelection !== !1 &&
            o
        ) {
            i._isSelectingCells = !0;
            let e = () => {
                (o.removeEventListener(`mouseup`, e),
                    (i._isSelectingCells = !1));
            };
            o.addEventListener(`mouseup`, e);
        }
        let l = e.row.id,
            u = e.column.id,
            d = c && U(e, `getIsSelected`, Bn);
        Dn(i, (e) => {
            let t = e[e.length - 1];
            if (s && t) {
                let n = e.slice(0, -1);
                return (n.push({ ...t, focusRowId: l, focusColumnId: u }), n);
            }
            let n = {
                anchorRowId: l,
                anchorColumnId: u,
                focusRowId: l,
                focusColumnId: u,
                ...(d ? { operation: `exclude` } : {}),
            };
            return c ? [...e, n] : [n];
        });
    };
}
function sr(e) {
    let t = Rn(e);
    return (n) => {
        if (!t) return;
        let r = e.table;
        if (!r._isSelectingCells) return;
        let i = r.atoms.cellSelection?.get(),
            a = i?.[i.length - 1];
        if (!a) return;
        let o = e.row.id,
            s = e.column.id;
        (a.focusRowId !== o || a.focusColumnId !== s) &&
            Dn(r, (e) => {
                if (!e.length) return e;
                let t = e.slice(0, -1);
                return (
                    t.push({
                        ...e[e.length - 1],
                        focusRowId: o,
                        focusColumnId: s,
                    }),
                    t
                );
            });
    };
}
var cr = {
        initTableInstanceData: (e) => {
            e._isSelectingCells = !1;
        },
        resetTableInstanceData: (e) => {
            e._isSelectingCells = !1;
        },
        getInitialState: (e) => ({ cellSelection: En(), ...e }),
        getDefaultTableOptions: (e) => ({
            onCellSelectionChange: z(`cellSelection`, e),
            autoResetCellSelection: !0,
            enableCellSelection: !0,
            enableCellRangeSelection: !0,
            enableMultiCellRangeSelection: !0,
            enableCellSelectionDrag: !0,
            isCellRangeSelectionEvent: (e) => {
                let t = e;
                return !!(t.shiftKey || t.nativeEvent?.shiftKey);
            },
            isMultiCellRangeSelectionEvent: (e) => {
                let t = e;
                return !!(
                    t.ctrlKey ||
                    t.metaKey ||
                    t.nativeEvent?.ctrlKey ||
                    t.nativeEvent?.metaKey
                );
            },
        }),
        assignCellPrototype: (e, t) => {
            H(`cellSelectionFeature`, e, t, {
                cell_getCanSelect: { fn: (e) => Rn(e) },
                cell_getIsSelected: { fn: (e) => Bn(e) },
                cell_getIsFocused: { fn: (e) => Vn(e) },
                cell_getTabIndex: { fn: (e) => Hn(e) },
                cell_getSelectionEdges: { fn: (e) => Un(e) },
                cell_getSelectionStartHandler: { fn: (e, t) => or(e, t) },
                cell_getSelectionExtendHandler: { fn: (e) => sr(e) },
            });
        },
        constructTableAPIs: (e) => {
            V(`cellSelectionFeature`, e, {
                table_setCellSelection: { fn: (t) => Dn(e, t) },
                table_resetCellSelection: { fn: (t) => On(e, t) },
                table_autoResetCellSelection: { fn: () => kn(e) },
                table_getCellSelectionColumnIndexes: {
                    fn: () => jn(e),
                    memoDeps: () => [
                        e.atoms.columnVisibility?.get(),
                        e.atoms.columnOrder?.get(),
                        e.atoms.columnPinning?.get(),
                        e.atoms.grouping?.get(),
                        e.options.columns,
                        e.options.groupedColumnMode,
                    ],
                },
                table_getCellSelectionMergeBounds: {
                    fn: () => Pn(e),
                    memoDeps: () => [
                        e.getCellSpanIndex?.(),
                        e.getRowsInDisplayOrder(),
                        U(e, `getCellSelectionColumnIndexes`, jn),
                    ],
                },
                table_getCellSelectionBounds: {
                    fn: () => K(e),
                    memoDeps: () => [
                        e.atoms.cellSelection?.get(),
                        e.getRowsInDisplayOrder(),
                        U(e, `getCellSelectionColumnIndexes`, jn),
                        U(e, `getCellSelectionMergeBounds`, Pn),
                    ],
                },
                table_selectCellRange: { fn: (t, n) => qn(e, t, n) },
                table_selectAllCells: { fn: () => Yn(e) },
                table_setFocusedCell: { fn: (t, n) => Kn(e, t, n) },
                table_getFocusedCell: { fn: () => Gn(e) },
                table_moveCellSelection: { fn: (t) => Qn(e, t) },
                table_extendCellSelection: { fn: (t) => $n(e, t) },
                table_getSelectedCellIds: {
                    fn: () => tr(e),
                    memoDeps: () => [
                        U(e, `getCellSelectionBounds`, K),
                        U(e, `getCellSelectionMergeBounds`, Pn),
                        e.getRowsInDisplayOrder(),
                        e.options.enableCellSelection,
                    ],
                },
                table_getSelectedCellRangesData: {
                    fn: () => nr(e),
                    memoDeps: () => [
                        U(e, `getCellSelectionBounds`, K),
                        e.getRowsInDisplayOrder(),
                        e.options.enableCellSelection,
                    ],
                },
                table_getSelectedCellCount: {
                    fn: () => rr(e),
                    memoDeps: () => [
                        U(e, `getCellSelectionBounds`, K),
                        U(e, `getCellSelectionMergeBounds`, Pn),
                        e.getRowsInDisplayOrder(),
                        e.options.enableCellSelection,
                    ],
                },
                table_getCellSelectionRowIds: {
                    fn: () => ir(e),
                    memoDeps: () => [
                        U(e, `getCellSelectionBounds`, K),
                        e.getRowsInDisplayOrder(),
                    ],
                },
                table_getCellSelectionColumnIds: {
                    fn: () => ar(e),
                    memoDeps: () => [U(e, `getCellSelectionBounds`, K)],
                },
            });
        },
    },
    lr = L(),
    ur = L(),
    dr = [],
    fr = [];
function pr(e) {
    let t = e.getRowModel().rows,
        n = e.atoms.rowPinning?.get();
    if (!n || (!n.top.length && !n.bottom.length))
        return { rows: t, sectionStarts: fr };
    let r = e,
        i = r.getTopRows?.() ?? [],
        a = r.getCenterRows?.() ?? t,
        o = r.getBottomRows?.() ?? [];
    return {
        rows: [...i, ...a, ...o],
        sectionStarts: [i.length, i.length + a.length],
    };
}
function mr(e, t) {
    let n = t.getVisibleCells?.() ?? t.getAllCells(),
        r = Array(n.length);
    for (let e = 0; e < n.length; e++) r[e] = n[e].column;
    let i = e.atoms.columnPinning?.get(),
        a = 0,
        o = r.length;
    if (i) {
        for (; a < o && i.start.includes(r[a].id);) a++;
        for (; o > a && i.end.includes(r[o - 1].id);) o--;
    }
    return { columns: r, centerStart: a, centerEnd: o };
}
function hr(e) {
    return e.columnDef.enableCellSpanning === !1
        ? !1
        : (e.table.options.enableCellSpanning ?? !0);
}
function gr(e) {
    let { rows: t, sectionStarts: n } = pr(e),
        r = t.length,
        i = { colSpans: dr, columnIndexes: ur, rowSpans: lr, rows: t };
    if (!r || e.options.enableCellSpanning === !1) return i;
    let { columns: a, centerStart: o, centerEnd: s } = mr(e, t[0]),
        c = a.length;
    if (!c) return i;
    let l = L();
    for (let e = 0; e < c; e++) l[a[e].id] = e;
    let u = new Uint8Array(r);
    for (let e = 0; e < n.length; e++) {
        let t = n[e];
        t < r && (u[t] = 1);
    }
    for (let e = 0; e < r; e++) {
        let n = t[e];
        n._cellSpanRowIndex = e;
        let r = e > 0 ? t[e - 1] : void 0;
        ((r && (n.depth !== r.depth || n.parentId !== r.parentId)) ||
            n.getIsGrouped?.() === !0) &&
            (u[e] = 1);
    }
    let d = [],
        f = !1;
    for (let n = 0; n < c; n++) {
        let i = a[n],
            l = i.columnDef.spanColumns;
        if (l === void 0 || !hr(i)) continue;
        let u = n < o ? o : n < s ? s : c;
        for (let a = 0; a < r; a++) {
            let r = d[a];
            if (r && r[n] === 0) continue;
            let o = ke(l) ? l({ column: i, row: t[a], table: e }) : l;
            if (!(o > 1)) continue;
            let s = Math.min(o, u - n);
            if (s < 2) continue;
            let p = r ?? (d[a] = new Int32Array(c).fill(1));
            p[n] = s;
            for (let e = n + 1; e < n + s; e++) p[e] = 0;
            f = !0;
        }
    }
    let p = L();
    for (let n = 0; n < c; n++) {
        let i = a[n],
            o = i.columnDef.spanRows;
        if (!o || !hr(i) || i.getIsGrouped?.() === !0) continue;
        let s = i.id,
            c = ke(o) ? o : void 0,
            l = new Int32Array(r).fill(1),
            m = !1,
            h = -1,
            g,
            _ = 1;
        for (let a = 0; a < r; a++) {
            let r = t[a],
                o = f ? d[a] : void 0,
                p = o ? o[n] : 1;
            if (p === 0) {
                h = -1;
                continue;
            }
            let v = r.getValue(s);
            h !== -1 &&
            !u[a] &&
            p === _ &&
            (c
                ? c({
                      anchorRow: t[h],
                      anchorValue: g,
                      column: i,
                      previousRow: t[a - 1],
                      row: r,
                      table: e,
                      value: v,
                  })
                : v != null && Object.is(v, g))
                ? ((l[a] = 0), (l[h] = l[h] + 1), (m = !0))
                : ((h = a), (g = v), (_ = p));
        }
        m && (p[s] = l);
    }
    return { colSpans: d, columnIndexes: l, rowSpans: p, rows: t };
}
function _r(e, t) {
    let n = t.row._cellSpanRowIndex;
    return n === void 0 || e.rows[n] !== t.row ? -1 : n;
}
function vr(e) {
    let t = e.row.table,
        n = U(t, `getCellSpanIndex`, gr),
        r = n.rowSpans[e.column.id];
    if (!r) return 1;
    let i = _r(n, e);
    return i === -1 ? 1 : r[i];
}
function yr(e) {
    let t = e.row.table,
        n = U(t, `getCellSpanIndex`, gr),
        r = _r(n, e);
    if (r === -1) return 1;
    let i = n.colSpans[r];
    if (!i) return 1;
    let a = n.columnIndexes[e.column.id];
    return a === void 0 ? 1 : i[a];
}
function br(e) {
    return vr(e) === 0 || yr(e) === 0;
}
var xr = {
    getDefaultTableOptions: () => ({ enableCellSpanning: !0 }),
    initRowInstanceData: (e) => {
        e._cellSpanRowIndex = -1;
    },
    assignCellPrototype: (e, t) => {
        H(`cellSpanningFeature`, e, t, {
            cell_getColSpan: { fn: (e) => yr(e) },
            cell_getIsCovered: { fn: (e) => br(e) },
            cell_getRowSpan: { fn: (e) => vr(e) },
        });
    },
    constructTableAPIs: (e) => {
        V(`cellSpanningFeature`, e, {
            table_getCellSpanIndex: {
                fn: () => gr(e),
                memoDeps: () => [
                    e.getRowModel().rows,
                    e.atoms.rowPinning?.get(),
                    e.options.keepPinnedRows,
                    e.atoms.columnVisibility?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.columnPinning?.get(),
                    e.atoms.grouping?.get(),
                    e.options.columns,
                    e.options.groupedColumnMode,
                    e.options.enableCellSpanning,
                ],
            },
        });
    },
};
function Sr(e, t) {
    let n = (t._rowModels.facetedMinMaxValues ??= L()),
        r = n[e.id];
    return (
        (r ||= n[e.id] =
            t.options.features.facetedMinMaxValues?.(t, e.id) ??
            (() => void 0)),
        r()
    );
}
function Cr(e, t) {
    let n = e?.id ?? ``,
        r = (t._rowModels.facetedRowModels ??= L()),
        i = r[n];
    return (
        (i ||= r[n] =
            t.options.features.facetedRowModel?.(t, n) ??
            (() => t.getPreFilteredRowModel())),
        i()
    );
}
function wr(e, t) {
    let n = (t._rowModels.facetedUniqueValues ??= L()),
        r = n[e.id];
    return (
        (r ||= n[e.id] =
            t.options.features.facetedUniqueValues?.(t, e.id) ?? Tr()),
        r()
    );
}
function Tr() {
    let e = new Map();
    return () => e;
}
function Er(e) {
    e._rowModels.globalFacetedMinMaxValues ||
        (e._rowModels.globalFacetedMinMaxValues =
            e.options.features.facetedMinMaxValues?.(e, `__global__`) ??
            (() => void 0));
    let t = e._rowModels.globalFacetedMinMaxValues;
    return t();
}
function Dr(e) {
    e._rowModels.globalFacetedRowModel ||
        (e._rowModels.globalFacetedRowModel =
            e.options.features.facetedRowModel?.(e, `__global__`) ??
            (() => e.getPreFilteredRowModel()));
    let t = e._rowModels.globalFacetedRowModel;
    return t();
}
function Or(e) {
    e._rowModels.globalFacetedUniqueValues ||
        (e._rowModels.globalFacetedUniqueValues =
            e.options.features.facetedUniqueValues?.(e, `__global__`) ?? Tr());
    let t = e._rowModels.globalFacetedUniqueValues;
    return t();
}
var kr = {
    assignColumnPrototype: (e, t) => {
        H(`columnFacetingFeature`, e, t, {
            column_getFacetedRowModel: { fn: (e) => Cr(e, e.table) },
            column_getFacetedMinMaxValues: { fn: (e) => Sr(e, e.table) },
            column_getFacetedUniqueValues: { fn: (e) => wr(e, e.table) },
        });
    },
    constructTableAPIs: (e) => {
        V(`columnFacetingFeature`, e, {
            table_getGlobalFacetedRowModel: { fn: () => Dr(e) },
            table_getGlobalFacetedMinMaxValues: { fn: () => Er(e) },
            table_getGlobalFacetedUniqueValues: { fn: () => Or(e) },
        });
    },
};
function Ar(e) {
    return !!e && typeof e == `object` && `aggregate` in e;
}
function jr(e) {
    return !!e && typeof e == `object` && `id` in e && `aggregationFn` in e;
}
function Mr(e) {
    return e === void 0 || Number.isNaN(e) ? 0 : Math.max(0, Math.floor(e));
}
function Nr(e, t, n, r, i) {
    if (e.subRows.length && t < n)
        for (let a = 0; a < e.subRows.length; a++)
            Nr(e.subRows[a], t + 1, n, r, i);
    else r.has(e.id) || (r.add(e.id), i.push(e));
}
function Pr(e, t, n, r) {
    if (e.subRows.length && t < n)
        for (let i = 0; i < e.subRows.length; i++)
            Pr(e.subRows[i], t + 1, n, r);
    else r.push(e);
}
function Fr(e, t = 0) {
    let n = [],
        r = new Set(),
        i = Mr(t);
    for (let t = 0; t < e.length; t++) Nr(e[t], 0, i, r, n);
    return n;
}
function Ir(e, t = 0) {
    let n = Mr(t),
        r = !1;
    if (n > 0) {
        for (let t = 0; t < e.length; t++)
            if (e[t].subRows.length) {
                r = !0;
                break;
            }
    }
    if (!r) return e;
    let i = [];
    for (let t = 0; t < e.length; t++) Pr(e[t], 0, n, i);
    return i;
}
function Lr(e) {
    if (typeof e == `number`) return `sum`;
    if (e instanceof Date && !Number.isNaN(e.getTime())) return `extent`;
}
function Rr(e) {
    let t = e.table.getCoreRowModel().flatRows[0]?.getValue(e.id),
        n = Lr(t);
    if (n) return e.table._rowModelFns.aggregationFns?.[n];
}
function zr(e, t) {
    return Ar(t)
        ? t
        : t === `auto`
          ? Rr(e)
          : e.table._rowModelFns.aggregationFns?.[t];
}
function Br(e) {
    let t = e.columnDef.aggregationFn,
        n = e.table._rowModelFns.aggregationFns,
        r = e.table.getCoreRowModel(),
        i = e._resolvedAggregationFnsCache;
    if (i && i.option === t && i.registry === n && i.coreRowModel === r)
        return i.value;
    let a = (i) => (
        (e._resolvedAggregationFnsCache = {
            coreRowModel: r,
            option: t,
            registry: n,
            value: i,
        }),
        i
    );
    if (t == null) return a([]);
    if (!Array.isArray(t))
        return a([
            { aggregationFn: zr(e, t), id: typeof t == `string` ? t : void 0 },
        ]);
    let o = L();
    for (let e = 0; e < t.length; e++) {
        let n = t[e],
            r = typeof n == `string` ? n : jr(n) ? n.id : void 0;
        r !== void 0 && (o[r] = (o[r] ?? 0) + 1);
    }
    let s = [];
    for (let n = 0; n < t.length; n++) {
        let r = t[n],
            i = typeof r == `string` ? r : jr(r) ? r.id : void 0;
        if (i === void 0) {
            s.push({ aggregationFn: void 0, id: void 0 });
            continue;
        }
        if (o[i] > 1) {
            s.push({ aggregationFn: void 0, id: i });
            continue;
        }
        let a = jr(r) ? r.aggregationFn : r;
        s.push({ aggregationFn: zr(e, a), id: i });
    }
    return a(s);
}
function Vr(e, t, n) {
    if (!t) return e;
    if (n && e && typeof e == `object`) return R(e, n) ? e[n] : void 0;
}
function Hr(e) {
    let { subRows: t, column: n, groupingRow: r, rows: i, uniqueRows: a } = e,
        o = n,
        s = Mr(e.maxDepth ?? o.columnDef.maxAggregationDepth),
        c = a ? Ir(i, s) : Fr(i, s),
        l = Br(o),
        u = Array.isArray(o.columnDef.aggregationFn),
        d =
            !!t?.length &&
            t.every((e) => !!e.groupingColumnId && e.groupingColumnId !== n.id),
        f = (e) => e.getValue(n.id),
        p = (e) => {
            let i = e.aggregationFn;
            if (!i) return;
            let a = {
                ...(t ? { subRows: t } : {}),
                column: n,
                columnId: n.id,
                getValue: f,
                ...(r ? { groupingRow: r } : {}),
                maxDepth: s,
                rows: c,
                table: n.table,
            };
            return d && i.merge
                ? i.merge({
                      ...a,
                      subRowResults: t.map((t) =>
                          Vr(t.getValue(n.id), u, e.id),
                      ),
                      subRows: t,
                  })
                : i.aggregate(a);
        };
    if (!u) return l[0] ? p(l[0]) : void 0;
    let m = L();
    for (let e = 0; e < l.length; e++) {
        let t = l[e];
        t.id !== void 0 && (m[t.id] = p(t));
    }
    return m;
}
function Ur(e, t) {
    let n = t?.rows,
        r = Mr(t?.maxDepth ?? e.columnDef.maxAggregationDepth),
        i = e.columnDef.getAggregationValue?.({
            column: e,
            maxDepth: r,
            rows: n,
            table: e.table,
        });
    if (i) return i.value;
    if (e.table.options.manualAggregation) return;
    if (n !== void 0) return Hr({ column: e, maxDepth: r, rows: n });
    let a = e.table.getPreGroupedRowModel(),
        o = e._aggregationValueCache,
        s = e.table._rowModelFns.aggregationFns,
        c = e.columnDef.aggregationFn;
    if (
        o &&
        o.dependency === a &&
        o.maxDepth === r &&
        o.registry === s &&
        o.aggregationFnOption === c
    )
        return o.value;
    let l = Hr({ column: e, maxDepth: r, rows: a.rows, uniqueRows: !0 });
    return (
        (e._aggregationValueCache = {
            aggregationFnOption: c,
            dependency: a,
            maxDepth: r,
            registry: s,
            value: l,
        }),
        l
    );
}
function Wr(e) {
    let t = e.row.groupingColumnId;
    return !t ||
        t === e.column.id ||
        e.column.table.atoms.grouping?.get?.()?.includes(e.column.id)
        ? !1
        : Br(e.column).some((e) => !!e.aggregationFn);
}
function Gr(e, t) {
    return e == null
        ? null
        : Array.isArray(t) && typeof e == `object`
          ? Object.keys(e)
                .map((t) => `${t}: ${String(e[t])}`)
                .join(`, `)
          : String(e);
}
var Kr = {
    getDefaultColumnDef: () => ({
        aggregatedCell: ({ column: e, getValue: t }) =>
            Gr(t(), e.columnDef.aggregationFn),
        aggregationFn: `auto`,
        maxAggregationDepth: 0,
    }),
    getDefaultTableOptions: () => ({ manualAggregation: !1 }),
    assignCellPrototype: (e, t) => {
        H(`rowAggregationFeature`, e, t, {
            cell_getIsAggregated: { fn: (e) => Wr(e) },
        });
    },
    assignColumnPrototype: (e, t) => {
        H(`rowAggregationFeature`, e, t, {
            column_getAggregationFns: { fn: (e) => Br(e) },
            column_getAggregationValue: { fn: (e, t) => Ur(e, t) },
            column_getAutoAggregationFn: {
                fn: (e) => Rr(e),
                memoDeps: (e) => [
                    e.table.getCoreRowModel(),
                    e.table._rowModelFns.aggregationFns,
                ],
            },
        });
    },
    initColumnInstanceData: (e) => {
        ((e._aggregationValueCache = void 0),
            (e._resolvedAggregationFnsCache = void 0));
    },
    constructTableAPIs: (e) => {
        V(`rowAggregationFeature`, e, {
            table__aggregateColumnValue: { fn: Hr },
        });
    },
};
function qr() {
    return [];
}
function Jr(e) {
    let t = e.table._rowModelFns.filterFns,
        n = e.table.getCoreRowModel().flatRows,
        r;
    for (let t = 0; t < n.length; t++) {
        let i = n[t].getValue(e.id);
        if (i != null) {
            r = i;
            break;
        }
    }
    let i;
    return (
        (i =
            typeof r == `string`
                ? `includesString`
                : typeof r == `number`
                  ? `inNumberRange`
                  : typeof r == `boolean`
                    ? `equals`
                    : Array.isArray(r)
                      ? `arrIncludes`
                      : Object.prototype.toString.call(r) === `[object Date]`
                        ? `inDateRange`
                        : typeof r == `object` && r
                          ? `equals`
                          : `weakEquals`),
        t?.[i]
    );
}
function Yr(e) {
    let t = null,
        n = e.table._rowModelFns.filterFns;
    return (
        (t = ke(e.columnDef.filterFn)
            ? e.columnDef.filterFn
            : e.columnDef.filterFn === `auto`
              ? Jr(e)
              : n?.[e.columnDef.filterFn]),
        t ?? void 0
    );
}
function Xr(e) {
    return (
        (e.columnDef.enableColumnFilter ?? !0) &&
        (e.table.options.enableColumnFilters ?? !0) &&
        (e.table.options.enableFilters ?? !0) &&
        !!e.accessorFn
    );
}
function Zr(e) {
    return $r(e) > -1;
}
function Qr(e) {
    return e.table.atoms.columnFilters?.get()?.find((t) => t.id === e.id)
        ?.value;
}
function $r(e) {
    return (
        e.table.atoms.columnFilters?.get()?.findIndex((t) => t.id === e.id) ??
        -1
    );
}
function ei(e, t) {
    ti(e.table, (n) => {
        let r = Yr(e),
            i = n.find((t) => t.id === e.id),
            a = Se(t, i ? i.value : void 0);
        if (ri(r, a, e)) return n.filter((t) => t.id !== e.id);
        let o = { id: e.id, value: a };
        return i
            ? n.map((t) => (t.id === e.id ? o : t))
            : n.length
              ? [...n, o]
              : [o];
    });
}
function ti(e, t) {
    let n = e.getAllLeafColumnsById();
    B(e, `columnFilters`, (e) =>
        Se(t, e).filter((e) => {
            let t = n[e.id];
            return !(t && ri(Yr(t), e.value, t));
        }),
    );
}
function ni(e, t) {
    ti(e, t ? [] : I(e.initialState.columnFilters ?? []));
}
function ri(e, t, n) {
    return t === void 0
        ? !0
        : e?.autoRemove
          ? !!e.autoRemove(t, n)
          : typeof t == `string` && !t;
}
var ii = {
    getInitialState: (e) => ({ columnFilters: qr(), ...e }),
    getDefaultColumnDef: () => ({ filterFn: `auto` }),
    getDefaultTableOptions: (e) => ({
        onColumnFiltersChange: z(`columnFilters`, e),
        filterFromLeafRows: !1,
        maxLeafRowFilterDepth: 100,
    }),
    assignColumnPrototype: (e, t) => {
        H(`columnFilteringFeature`, e, t, {
            column_getAutoFilterFn: { fn: (e) => Jr(e) },
            column_getFilterFn: { fn: (e) => Yr(e) },
            column_getCanFilter: { fn: (e) => Xr(e) },
            column_getIsFiltered: { fn: (e) => Zr(e) },
            column_getFilterValue: { fn: (e) => Qr(e) },
            column_getFilterIndex: { fn: (e) => $r(e) },
            column_setFilterValue: { fn: (e, t) => ei(e, t) },
        });
    },
    initRowInstanceData: (e) => {
        ((e.columnFilters = L()), (e.columnFiltersMeta = L()));
    },
    constructTableAPIs: (e) => {
        V(`columnFilteringFeature`, e, {
            table_setColumnFilters: { fn: (t) => ti(e, t) },
            table_resetColumnFilters: { fn: (t) => ni(e, t) },
        });
    },
};
function ai() {
    return [];
}
function oi(e) {
    let t = (e) => {
        let t = L();
        for (let n = 0; n < e.length; n++) t[e[n].id] = n;
        return t;
    };
    return {
        all: t(G(e)),
        center: t(G(e, `center`)),
        start: t(G(e, `start`)),
        end: t(G(e, `end`)),
    };
}
function si(e, t) {
    return (
        U(e.table, `getColumnIndexes`, oi)[
            t === `start`
                ? `start`
                : t === `end`
                  ? `end`
                  : t === `center`
                    ? `center`
                    : `all`
        ][e.id] ?? -1
    );
}
function ci(e, t) {
    return G(e.table, t)[0]?.id === e.id;
}
function li(e, t) {
    let n = G(e.table, t);
    return n[n.length - 1]?.id === e.id;
}
function ui(e, t) {
    B(e, `columnOrder`, t);
}
function di(e, t) {
    ui(e, t ? [] : I(e.initialState.columnOrder ?? []));
}
function fi(e) {
    let t = e.atoms.columnOrder?.get();
    return (n) => {
        let r = [];
        if (!t?.length) r = n;
        else {
            let e = new Map();
            for (let t = 0; t < n.length; t++) {
                let r = n[t];
                e.set(r.id, r);
            }
            for (let n = 0; n < t.length; n++) {
                let i = t[n],
                    a = e.get(i);
                a && (r.push(a), e.delete(i));
            }
            for (let t = 0; t < n.length; t++) {
                let i = n[t];
                e.has(i.id) && r.push(i);
            }
        }
        return pi(e, r);
    };
}
function pi(e, t) {
    let n = e.atoms.grouping?.get() ?? [],
        { groupedColumnMode: r } = e.options;
    if (!n.length || !r) return t;
    let i = t.filter((e) => !n.includes(e.id));
    if (r === `remove`) return i;
    let a = new Map();
    for (let e = 0; e < t.length; e++) {
        let n = t[e];
        a.set(n.id, n);
    }
    let o = [];
    for (let e = 0; e < n.length; e++) {
        let t = a.get(n[e]);
        t && o.push(t);
    }
    return [...o, ...i];
}
function mi() {
    return [];
}
function hi(e) {
    bi(e.table, (t) =>
        t.includes(e.id) ? t.filter((t) => t !== e.id) : [...t, e.id],
    );
}
function gi(e) {
    return (
        (e.columnDef.enableGrouping ?? !0) &&
        (e.table.options.enableGrouping ?? !0) &&
        (!!e.accessorFn || !!e.columnDef.getGroupingValue)
    );
}
function _i(e) {
    return !!e.table.atoms.grouping?.get()?.includes(e.id);
}
function vi(e) {
    return e.table.atoms.grouping?.get()?.indexOf(e.id) ?? -1;
}
function yi(e) {
    let t = gi(e);
    return () => {
        t && hi(e);
    };
}
function bi(e, t) {
    B(e, `grouping`, t);
}
function xi(e, t) {
    bi(e, t ? [] : I(e.initialState.grouping ?? []));
}
function Si(e) {
    return !!e.groupingColumnId;
}
function Ci(e, t) {
    if (e._groupingValuesCache && R(e._groupingValuesCache, t))
        return e._groupingValuesCache[t];
    let n = e.table.getColumn(t);
    return n.columnDef.getGroupingValue
        ? (e._groupingValuesCache &&
              (e._groupingValuesCache[t] = n.columnDef.getGroupingValue(
                  e.original,
                  e.index,
                  e,
              )),
          e._groupingValuesCache?.[t])
        : e.getValue(t);
}
function wi(e) {
    let t = e.row;
    return _i(e.column) && e.column.id === t.groupingColumnId;
}
function Ti(e) {
    return !wi(e) && _i(e.column);
}
var Ei = {
        getInitialState: (e) => ({ grouping: mi(), ...e }),
        getDefaultTableOptions: (e) => ({
            onGroupingChange: z(`grouping`, e),
            groupedColumnMode: `reorder`,
        }),
        assignCellPrototype: (e, t) => {
            H(`columnGroupingFeature`, e, t, {
                cell_getIsGrouped: { fn: (e) => wi(e) },
                cell_getIsPlaceholder: { fn: (e) => Ti(e) },
            });
        },
        assignColumnPrototype: (e, t) => {
            H(`columnGroupingFeature`, e, t, {
                column_toggleGrouping: { fn: (e) => hi(e) },
                column_getCanGroup: { fn: (e) => gi(e) },
                column_getIsGrouped: { fn: (e) => _i(e) },
                column_getGroupedIndex: { fn: (e) => vi(e) },
                column_getToggleGroupingHandler: { fn: (e) => yi(e) },
            });
        },
        assignRowPrototype: (e, t) => {
            H(`columnGroupingFeature`, e, t, {
                row_getIsGrouped: { fn: (e) => Si(e) },
                row_getGroupingValue: { fn: (e, t) => Ci(e, t) },
            });
        },
        initRowInstanceData: (e) => {
            e._groupingValuesCache = L();
        },
        constructTableAPIs: (e) => {
            V(`columnGroupingFeature`, e, {
                table_setGrouping: { fn: (t) => bi(e, t) },
                table_resetGrouping: { fn: (t) => xi(e, t) },
                table__orderGroupedColumns: { fn: (t) => pi(e, t) },
            });
        },
    },
    Di = {
        getInitialState: (e) => ({ columnOrder: ai(), ...e }),
        getDefaultTableOptions: (e) => ({
            onColumnOrderChange: z(`columnOrder`, e),
        }),
        assignColumnPrototype: (e, t) => {
            H(`columnOrderingFeature`, e, t, {
                column_getIndex: { fn: (e, t) => si(e, t) },
                column_getIsFirstColumn: { fn: (e, t) => ci(e, t) },
                column_getIsLastColumn: { fn: (e, t) => li(e, t) },
            });
        },
        constructTableAPIs: (e) => {
            V(`columnOrderingFeature`, e, {
                table_getColumnIndexes: {
                    fn: () => oi(e),
                    memoDeps: () => [
                        e.options.columns,
                        e.atoms.columnOrder?.get(),
                        e.atoms.columnPinning?.get(),
                        e.atoms.columnVisibility?.get(),
                        e.atoms.grouping?.get(),
                        e.options.groupedColumnMode,
                    ],
                },
                table_setColumnOrder: { fn: (t) => ui(e, t) },
                table_resetColumnOrder: { fn: (t) => di(e, t) },
                table_getOrderColumnsFn: {
                    fn: () => fi(e),
                    memoDeps: () => [
                        e.atoms.columnOrder?.get(),
                        e.atoms.grouping?.get(),
                        e.options.groupedColumnMode,
                    ],
                },
            });
        },
    };
function q() {
    return { start: [], end: [] };
}
function Oi(e, t) {
    let n = e.getLeafColumns(),
        r = [];
    for (let e = 0; e < n.length; e++) {
        let t = n[e].id;
        t && r.push(t);
    }
    Fi(e.table, (e) =>
        t === `end`
            ? {
                  start: e.start.filter((e) => !r.includes(e)),
                  end: [...e.end.filter((e) => !r.includes(e)), ...r],
              }
            : t === `start`
              ? {
                    start: [...e.start.filter((e) => !r.includes(e)), ...r],
                    end: e.end.filter((e) => !r.includes(e)),
                }
              : {
                    start: e.start.filter((e) => !r.includes(e)),
                    end: e.end.filter((e) => !r.includes(e)),
                },
    );
}
function ki(e) {
    return e
        .getLeafColumns()
        .some(
            (t) =>
                (t.columnDef.enablePinning ?? !0) &&
                (e.table.options.enableColumnPinning ?? !0),
        );
}
function Ai(e) {
    let t = e.getLeafColumns(),
        { start: n, end: r } = e.table.atoms.columnPinning?.get() ?? q();
    for (let e = 0; e < t.length; e++) if (n.includes(t[e].id)) return `start`;
    for (let e = 0; e < t.length; e++) if (r.includes(t[e].id)) return `end`;
    return !1;
}
function ji(e) {
    let t = Ai(e);
    return t
        ? (e.table.atoms.columnPinning?.get()?.[t].indexOf(e.id) ?? -1)
        : 0;
}
function Mi(e) {
    let t = He(e),
        { start: n, end: r } = e.table.atoms.columnPinning?.get() ?? q();
    if (!n.length && !r.length) return t;
    let i = [...n, ...r];
    return t.filter((e) => !i.includes(e.column.id));
}
function Ni(e) {
    let { start: t } = e.table.atoms.columnPinning?.get() ?? q();
    if (!t.length) return [];
    let n = Ue(e),
        r = [];
    for (let e = 0; e < t.length; e++) {
        let i = n[t[e]];
        i && ((i.position = `start`), r.push(i));
    }
    return r;
}
function Pi(e) {
    let { end: t } = e.table.atoms.columnPinning?.get() ?? q();
    if (!t.length) return [];
    let n = Ue(e),
        r = [];
    for (let e = 0; e < t.length; e++) {
        let i = n[t[e]];
        i && ((i.position = `end`), r.push(i));
    }
    return r;
}
function Fi(e, t) {
    B(e, `columnPinning`, t);
}
function Ii(e, t) {
    Fi(e, t ? q() : I(e.initialState.columnPinning ?? q()));
}
function Li(e, t) {
    let n = e.atoms.columnPinning?.get();
    return t ? !!n?.[t].length : !!(n?.start.length || n?.end.length);
}
function Ri(e) {
    let t = e.getAllColumns(),
        n = e.getAllLeafColumnsById(),
        { start: r } = e.atoms.columnPinning?.get() ?? q(),
        i = [];
    for (let e = 0; e < r.length; e++) {
        let t = n[r[e]];
        t && W(t) && i.push(t);
    }
    return yt(t, i, e, `start`);
}
function zi(e) {
    let t = e.getAllColumns(),
        n = e.getAllLeafColumnsById(),
        { end: r } = e.atoms.columnPinning?.get() ?? q(),
        i = [];
    for (let e = 0; e < r.length; e++) {
        let t = n[r[e]];
        t && W(t) && i.push(t);
    }
    return yt(t, i, e, `end`);
}
function Bi(e) {
    let t = e.getAllColumns(),
        n = Ve(e),
        { start: r, end: i } = e.atoms.columnPinning?.get() ?? q();
    if (r.length || i.length) {
        let e = [...r, ...i];
        n = n.filter((t) => !e.includes(t.id));
    }
    return yt(t, n, e, `center`);
}
function Vi(e) {
    return [...U(e, `getStartHeaderGroups`, Ri)].reverse();
}
function Hi(e) {
    return [...U(e, `getEndHeaderGroups`, zi)].reverse();
}
function Ui(e) {
    return [...U(e, `getCenterHeaderGroups`, Bi)].reverse();
}
function Wi(e) {
    let t = U(e, `getStartHeaderGroups`, Ri),
        n = [];
    for (let e = 0; e < t.length; e++) {
        let r = t[e].headers;
        for (let e = 0; e < r.length; e++) n.push(r[e]);
    }
    return n;
}
function Gi(e) {
    let t = U(e, `getEndHeaderGroups`, zi),
        n = [];
    for (let e = 0; e < t.length; e++) {
        let r = t[e].headers;
        for (let e = 0; e < r.length; e++) n.push(r[e]);
    }
    return n;
}
function Ki(e) {
    let t = U(e, `getCenterHeaderGroups`, Bi),
        n = [];
    for (let e = 0; e < t.length; e++) {
        let r = t[e].headers;
        for (let e = 0; e < r.length; e++) n.push(r[e]);
    }
    return n;
}
function qi(e) {
    return U(e, `getStartFlatHeaders`, Wi).filter((e) => !e.subHeaders.length);
}
function Ji(e) {
    return U(e, `getEndFlatHeaders`, Gi).filter((e) => !e.subHeaders.length);
}
function Yi(e) {
    return U(e, `getCenterFlatHeaders`, Ki).filter((e) => !e.subHeaders.length);
}
function Xi(e) {
    let { start: t } = e.atoms.columnPinning?.get() ?? q(),
        n = e.getAllLeafColumnsById(),
        r = [];
    for (let e = 0; e < t.length; e++) {
        let i = n[t[e]];
        i && r.push(i);
    }
    return r;
}
function Zi(e) {
    let { end: t } = e.atoms.columnPinning?.get() ?? q(),
        n = e.getAllLeafColumnsById(),
        r = [];
    for (let e = 0; e < t.length; e++) {
        let i = n[t[e]];
        i && r.push(i);
    }
    return r;
}
function Qi(e) {
    let { start: t, end: n } = e.atoms.columnPinning?.get() ?? q();
    if (!t.length && !n.length) return e.getAllLeafColumns();
    let r = [...t, ...n];
    return e.getAllLeafColumns().filter((e) => !r.includes(e.id));
}
function $i(e, t) {
    return t
        ? t === `start`
            ? U(e, `getStartLeafColumns`, Xi)
            : t === `end`
              ? U(e, `getEndLeafColumns`, Zi)
              : U(e, `getCenterLeafColumns`, Qi)
        : e.getAllLeafColumns();
}
function ea(e) {
    return U(e, `getStartLeafColumns`, Xi).filter((e) => W(e));
}
function ta(e) {
    return U(e, `getEndLeafColumns`, Zi).filter((e) => W(e));
}
function na(e) {
    return U(e, `getCenterLeafColumns`, Qi).filter((e) => W(e));
}
function ra(e, t) {
    return t
        ? t === `start`
            ? U(e, `getStartVisibleLeafColumns`, ea)
            : t === `end`
              ? U(e, `getEndVisibleLeafColumns`, ta)
              : U(e, `getCenterVisibleLeafColumns`, na)
        : Ve(e);
}
function ia(e, t, n, r) {
    let i = e.atoms.columnPinning?.get();
    if (!i || (!i.start.length && !i.end.length)) return t;
    let { start: a, end: o } = i,
        s = r?.();
    if (!s) {
        s = L();
        for (let e = 0; e < t.length; e++) s[n(t[e])] = t[e];
    }
    let c = [];
    for (let e = 0; e < a.length; e++) {
        let t = s[a[e]];
        t && c.push(t);
    }
    for (let e = 0; e < t.length; e++) {
        let r = n(t[e]);
        !a.includes(r) && !o.includes(r) && c.push(t[e]);
    }
    for (let e = 0; e < o.length; e++) {
        let t = s[o[e]];
        t && c.push(t);
    }
    return c;
}
var aa = {
    getInitialState: (e) => ({
        columnPinning: { ...q(), ...e.columnPinning },
        ...e,
    }),
    getDefaultTableOptions: (e) => ({
        onColumnPinningChange: z(`columnPinning`, e),
    }),
    assignColumnPrototype: (e, t) => {
        H(`columnPinningFeature`, e, t, {
            column_pin: { fn: (e, t) => Oi(e, t) },
            column_getCanPin: { fn: (e) => ki(e) },
            column_getPinnedIndex: { fn: (e) => ji(e) },
            column_getIsPinned: { fn: (e) => Ai(e) },
        });
    },
    assignRowPrototype: (e, t) => {
        H(`columnPinningFeature`, e, t, {
            row_getCenterVisibleCells: {
                fn: (e) => Mi(e),
                memoDeps: (e) => [
                    e.getAllCells(),
                    e.table.atoms.columnPinning?.get(),
                    e.table.atoms.columnVisibility?.get(),
                ],
            },
            row_getStartVisibleCells: {
                fn: (e) => Ni(e),
                memoDeps: (e) => [
                    e.getAllCells(),
                    e.table.atoms.columnPinning?.get()?.start,
                    e.table.atoms.columnVisibility?.get(),
                ],
            },
            row_getEndVisibleCells: {
                fn: (e) => Pi(e),
                memoDeps: (e) => [
                    e.getAllCells(),
                    e.table.atoms.columnPinning?.get()?.end,
                    e.table.atoms.columnVisibility?.get(),
                ],
            },
        });
    },
    constructTableAPIs: (e) => {
        V(`columnPinningFeature`, e, {
            table_setColumnPinning: { fn: (t) => Fi(e, t) },
            table_resetColumnPinning: { fn: (t) => Ii(e, t) },
            table_getIsSomeColumnsPinned: { fn: (t) => Li(e, t) },
            table__orderByColumnPinning: { fn: (t, n, r) => ia(e, t, n, r) },
            table_getStartHeaderGroups: {
                fn: () => Ri(e),
                memoDeps: () => [
                    e.getAllColumns(),
                    Ve(e),
                    e.atoms.columnPinning?.get()?.start,
                    e.atoms.columnOrder?.get(),
                ],
            },
            table_getCenterHeaderGroups: {
                fn: () => Bi(e),
                memoDeps: () => [
                    e.getAllColumns(),
                    Ve(e),
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnOrder?.get(),
                ],
            },
            table_getEndHeaderGroups: {
                fn: () => zi(e),
                memoDeps: () => [
                    e.getAllColumns(),
                    Ve(e),
                    e.atoms.columnPinning?.get()?.end,
                    e.atoms.columnOrder?.get(),
                ],
            },
            table_getStartFooterGroups: {
                fn: () => Vi(e),
                memoDeps: () => [U(e, `getStartHeaderGroups`, Ri)],
            },
            table_getCenterFooterGroups: {
                fn: () => Ui(e),
                memoDeps: () => [U(e, `getCenterHeaderGroups`, Bi)],
            },
            table_getEndFooterGroups: {
                fn: () => Hi(e),
                memoDeps: () => [U(e, `getEndHeaderGroups`, zi)],
            },
            table_getStartFlatHeaders: {
                fn: () => Wi(e),
                memoDeps: () => [U(e, `getStartHeaderGroups`, Ri)],
            },
            table_getEndFlatHeaders: {
                fn: () => Gi(e),
                memoDeps: () => [U(e, `getEndHeaderGroups`, zi)],
            },
            table_getCenterFlatHeaders: {
                fn: () => Ki(e),
                memoDeps: () => [U(e, `getCenterHeaderGroups`, Bi)],
            },
            table_getStartLeafHeaders: {
                fn: () => qi(e),
                memoDeps: () => [U(e, `getStartHeaderGroups`, Ri)],
            },
            table_getEndLeafHeaders: {
                fn: () => Ji(e),
                memoDeps: () => [U(e, `getEndHeaderGroups`, zi)],
            },
            table_getCenterLeafHeaders: {
                fn: () => Yi(e),
                memoDeps: () => [U(e, `getCenterHeaderGroups`, Bi)],
            },
            table_getStartLeafColumns: {
                fn: () => Xi(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getEndLeafColumns: {
                fn: () => Zi(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getCenterLeafColumns: {
                fn: () => Qi(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getPinnedLeafColumns: { fn: (t) => $i(e, t) },
            table_getStartVisibleLeafColumns: {
                fn: () => ea(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnVisibility?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getCenterVisibleLeafColumns: {
                fn: () => na(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnVisibility?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getEndVisibleLeafColumns: {
                fn: () => ta(e),
                memoDeps: () => [
                    e.options.columns,
                    e.atoms.columnPinning?.get(),
                    e.atoms.columnVisibility?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.groupedColumnMode,
                ],
            },
            table_getPinnedVisibleLeafColumns: { fn: (t) => ra(e, t) },
        });
    },
};
function oa() {
    return L();
}
function sa() {
    return { size: 150, minSize: 20, maxSize: 2 ** 53 - 1 };
}
function ca(e) {
    let t = sa(),
        n = e.table.atoms.columnSizing?.get(),
        r = n && R(n, e.id) ? n[e.id] : void 0;
    return Math.min(
        Math.max(
            e.columnDef.minSize ?? t.minSize,
            r ?? e.columnDef.size ?? t.size,
        ),
        e.columnDef.maxSize ?? t.maxSize,
    );
}
function la(e) {
    let t = L(),
        n = L(),
        r = Array(e.length),
        i = 0;
    for (let n = 0; n < e.length; n++) {
        let a = e[n],
            o = U(a, `getSize`, ca);
        ((r[n] = o), (t[a.id] = i), (i += o));
    }
    let a = 0;
    for (let t = e.length - 1; t >= 0; t--) ((n[e[t].id] = a), (a += r[t]));
    return { starts: t, afters: n };
}
function ua(e) {
    return {
        all: la(G(e)),
        center: la(G(e, `center`)),
        start: la(G(e, `start`)),
        end: la(G(e, `end`)),
    };
}
function da(e) {
    return e === `start`
        ? `start`
        : e === `end`
          ? `end`
          : e === `center`
            ? `center`
            : `all`;
}
function fa(e, t) {
    return U(e.table, `getColumnOffsets`, ua)[da(t)].starts[e.id] ?? 0;
}
function pa(e, t) {
    return U(e.table, `getColumnOffsets`, ua)[da(t)].afters[e.id] ?? 0;
}
function ma(e) {
    va(e.table, (t) => {
        let n = L(),
            r = Object.keys(t);
        for (let i = 0; i < r.length; i++) {
            let a = r[i];
            a !== e.id && (n[a] = t[a]);
        }
        return n;
    });
}
function ha(e) {
    if (!e.subHeaders.length) return ca(e.column);
    let t = 0;
    for (let n = 0; n < e.subHeaders.length; n++) t += ha(e.subHeaders[n]);
    return t;
}
function ga(e) {
    return ha(e);
}
function _a(e) {
    if (e.index > 0) {
        let t = e.headerGroup?.headers[e.index - 1];
        if (t) return U(t, `getStart`, _a) + U(t, `getSize`, ga);
    }
    return 0;
}
function va(e, t) {
    e.options.onColumnSizingChange?.(t);
}
function ya(e, t) {
    va(e, t ? L() : Object.assign(L(), I(e.initialState.columnSizing ?? {})));
}
function ba(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t += U(e[n], `getSize`, ca);
    return t;
}
function xa(e) {
    return e.getHeaderGroups()[0]?.headers.reduce((e, t) => e + ga(t), 0) ?? 0;
}
function Sa(e) {
    return ba(G(e, `start`));
}
function Ca(e) {
    return ba(G(e, `center`));
}
function wa(e) {
    return ba(G(e, `end`));
}
function Ta() {
    return {
        startOffset: null,
        startSize: null,
        deltaOffset: null,
        deltaPercentage: null,
        isResizingColumn: !1,
        columnSizingStart: [],
    };
}
function Ea(e) {
    return (
        (e.columnDef.enableResizing ?? !0) &&
        (e.table.options.enableColumnResizing ?? !0)
    );
}
function Da(e) {
    return e.table.atoms.columnResizing?.get()?.isResizingColumn === e.id;
}
function Oa(e, t) {
    let n = e.table.getColumn(e.column.id),
        r = Ea(n);
    return (i) => {
        if (!r || (Na(i) && i.touches.length > 1)) return;
        let a = ga(e),
            o = e.getLeafHeaders().map((e) => [e.column.id, ca(e.column)]),
            s = Na(i) ? Math.round(i.touches[0].clientX) : i.clientX,
            c = L(),
            l = (e, t) => {
                if (typeof t != `number`) return;
                let r = n.table,
                    i =
                        r.options.columnResizeMode === `onChange` ||
                        e === `end`;
                r._reactivity.batch(() => {
                    (ka(r, (e) => {
                        let n =
                                r.options.columnResizeDirection === `rtl`
                                    ? -1
                                    : 1,
                            a = (t - (e.startOffset ?? 0)) * n,
                            o = e.startSize ?? 0,
                            s = Math.max(o > 0 ? a / o : 0, -0.999999);
                        if (i) {
                            let t = e.columnSizingStart;
                            for (let e = 0; e < t.length; e++) {
                                let n = t[e],
                                    r = n[1];
                                c[n[0]] =
                                    Math.round(
                                        Math.max(
                                            r > 0 ? r + r * s : a / t.length,
                                            0,
                                        ) * 100,
                                    ) / 100;
                            }
                        }
                        return { ...e, deltaOffset: a, deltaPercentage: s };
                    }),
                        i && va(r, (e) => Object.assign(L(), e, c)));
                });
            },
            u = null,
            d = !1,
            f,
            p = () => {
                d
                    ? ((d = !1), l(`move`, f), (u = requestAnimationFrame(p)))
                    : (u = null);
            },
            m = (e) => {
                ((f = e),
                    typeof requestAnimationFrame == `function`
                        ? u === null
                            ? (l(`move`, e), (u = requestAnimationFrame(p)))
                            : (d = !0)
                        : l(`move`, e));
            },
            h = (e) => {
                (u !== null && (cancelAnimationFrame(u), (u = null), (d = !1)),
                    n.table._reactivity.batch(() => {
                        (l(`end`, e ?? f),
                            ka(n.table, (e) => ({
                                ...e,
                                isResizingColumn: !1,
                                startOffset: null,
                                startSize: null,
                                deltaOffset: null,
                                deltaPercentage: null,
                                columnSizingStart: [],
                            })));
                    }));
            },
            g = t || (typeof document < `u` ? document : null),
            _ = {
                moveHandler: (e) => m(e.clientX),
                upHandler: (e) => {
                    (g?.removeEventListener(`mousemove`, _.moveHandler),
                        g?.removeEventListener(`mouseup`, _.upHandler),
                        h(e.clientX));
                },
            },
            v = {
                moveHandler: (e) => (
                    e.cancelable && (e.preventDefault(), e.stopPropagation()),
                    m(e.touches[0].clientX),
                    !1
                ),
                upHandler: (e) => {
                    (y(),
                        e.cancelable &&
                            (e.preventDefault(), e.stopPropagation()),
                        h(e.touches[0]?.clientX));
                },
                cancelHandler: () => {
                    (y(), h());
                },
            },
            y = () => {
                (g?.removeEventListener(`touchmove`, v.moveHandler),
                    g?.removeEventListener(`touchend`, v.upHandler),
                    g?.removeEventListener(`touchcancel`, v.cancelHandler));
            },
            b = Ma() ? { passive: !1 } : !1;
        (Na(i)
            ? (g?.addEventListener(`touchmove`, v.moveHandler, b),
              g?.addEventListener(`touchend`, v.upHandler, b),
              g?.addEventListener(`touchcancel`, v.cancelHandler, b))
            : (g?.addEventListener(`mousemove`, _.moveHandler, b),
              g?.addEventListener(`mouseup`, _.upHandler, b)),
            ka(n.table, (e) => ({
                ...e,
                startOffset: s,
                startSize: a,
                deltaOffset: 0,
                deltaPercentage: 0,
                columnSizingStart: o,
                isResizingColumn: n.id,
            })));
    };
}
function ka(e, t) {
    e.options.onColumnResizingChange?.(t);
}
function Aa(e, t) {
    ka(e, t ? Ta() : I(e.initialState.columnResizing ?? Ta()));
}
var ja = null;
function Ma() {
    if (typeof ja == `boolean`) return ja;
    let e = !1;
    try {
        let t = {
                get passive() {
                    return ((e = !0), !1);
                },
            },
            n = () => {};
        (window.addEventListener(`test`, n, t),
            window.removeEventListener(`test`, n));
    } catch {
        e = !1;
    }
    return ((ja = e), ja);
}
function Na(e) {
    return e.type === `touchstart`;
}
var Pa = {
        getInitialState: (e) => ({ columnResizing: Ta(), ...e }),
        getDefaultTableOptions: (e) => ({
            columnResizeMode: `onEnd`,
            columnResizeDirection: `ltr`,
            onColumnResizingChange: z(`columnResizing`, e),
        }),
        assignColumnPrototype: (e, t) => {
            H(`columnResizingFeature`, e, t, {
                column_getCanResize: { fn: (e) => Ea(e) },
                column_getIsResizing: { fn: (e) => Da(e) },
            });
        },
        assignHeaderPrototype: (e, t) => {
            H(`columnResizingFeature`, e, t, {
                header_getResizeHandler: { fn: (e, t) => Oa(e, t) },
            });
        },
        constructTableAPIs: (e) => {
            V(`columnResizingFeature`, e, {
                table_setColumnResizing: { fn: (t) => ka(e, t) },
                table_resetHeaderSizeInfo: { fn: (t) => Aa(e, t) },
            });
        },
    },
    Fa = {
        getInitialState: (e) => ({ columnSizing: oa(), ...e }),
        getDefaultColumnDef: () => sa(),
        getDefaultTableOptions: (e) => ({
            onColumnSizingChange: z(`columnSizing`, e),
        }),
        assignColumnPrototype: (e, t) => {
            H(`columnSizingFeature`, e, t, {
                column_getSize: {
                    fn: (e) => ca(e),
                    memoDeps: (e) => [
                        t.options.columns,
                        t.atoms.columnSizing?.get()?.[e.id],
                    ],
                },
                column_getStart: { fn: (e, t) => fa(e, t) },
                column_getAfter: { fn: (e, t) => pa(e, t) },
                column_resetSize: { fn: (e) => ma(e) },
            });
        },
        assignHeaderPrototype: (e, t) => {
            H(`columnSizingFeature`, e, t, {
                header_getSize: {
                    fn: (e) => ga(e),
                    memoDeps: (e) => [
                        t.options.columns,
                        e.column.columns.length > 0
                            ? t.atoms.columnSizing?.get()
                            : t.atoms.columnSizing?.get()?.[e.column.id],
                    ],
                },
                header_getStart: {
                    fn: (e) => _a(e),
                    memoDeps: () => [
                        t.options.columns,
                        t.atoms.columnSizing?.get(),
                        t.atoms.columnOrder?.get(),
                        t.atoms.columnPinning?.get(),
                        t.atoms.columnVisibility?.get(),
                        t.atoms.grouping?.get(),
                        t.options.groupedColumnMode,
                    ],
                },
            });
        },
        constructTableAPIs: (e) => {
            V(`columnSizingFeature`, e, {
                table_getColumnOffsets: {
                    fn: () => ua(e),
                    memoDeps: () => [
                        e.options.columns,
                        e.atoms.columnSizing?.get(),
                        e.atoms.columnOrder?.get(),
                        e.atoms.columnPinning?.get(),
                        e.atoms.columnVisibility?.get(),
                        e.atoms.grouping?.get(),
                        e.options.groupedColumnMode,
                    ],
                },
                table_setColumnSizing: { fn: (t) => va(e, t) },
                table_resetColumnSizing: { fn: (t) => ya(e, t) },
                table_getTotalSize: {
                    fn: () => xa(e),
                    memoDeps: () => [
                        e.atoms.columnSizing?.get(),
                        e.getHeaderGroups(),
                    ],
                },
                table_getStartTotalSize: {
                    fn: () => Sa(e),
                    memoDeps: () => [
                        e.atoms.columnSizing?.get(),
                        e.getHeaderGroups(),
                    ],
                },
                table_getCenterTotalSize: {
                    fn: () => Ca(e),
                    memoDeps: () => [
                        e.atoms.columnSizing?.get(),
                        e.getHeaderGroups(),
                    ],
                },
                table_getEndTotalSize: {
                    fn: () => wa(e),
                    memoDeps: () => [
                        e.atoms.columnSizing?.get(),
                        e.getHeaderGroups(),
                    ],
                },
            });
        },
    };
function Ia() {
    return L();
}
function La(e, t) {
    Ra(e) &&
        Wa(e.table, (n) => {
            let r = Object.assign(L(), n),
                i = t ?? !U(e, `getIsVisible`, J),
                a = e.getLeafColumns();
            for (let e = 0; e < a.length; e++) {
                let t = a[e];
                Ra(t) && (r[t.id] = i);
            }
            return r;
        });
}
function J(e) {
    let t = e.table.atoms.columnVisibility?.get();
    if (!t) return !0;
    let n = e.columns;
    return n.length
        ? n.some((e) => U(e, `getIsVisible`, J))
        : ((R(t, e.id) ? t[e.id] : void 0) ?? !0);
}
function Ra(e) {
    return (
        (e.columnDef.enableHiding ?? !0) && (e.table.options.enableHiding ?? !0)
    );
}
function za(e) {
    return (t) => {
        La(e, t.target.checked);
    };
}
function Ba(e) {
    let t = e.getAllCells(),
        n = [];
    for (let e = 0; e < t.length; e++) {
        let r = t[e];
        U(r.column, `getIsVisible`, J) && n.push(r);
    }
    return Ge(
        e.table,
        n,
        (e) => e.column.id,
        () => U(e, `getVisibleCellsByColumnId`, Va),
    );
}
function Va(e) {
    let t = L(),
        n = e.getAllCells();
    for (let e = 0; e < n.length; e++) {
        let r = n[e];
        U(r.column, `getIsVisible`, J) && (t[r.column.id] = r);
    }
    return t;
}
function Ha(e) {
    return e.getAllFlatColumns().filter((e) => U(e, `getIsVisible`, J));
}
function Ua(e) {
    return e.getAllLeafColumns().filter((e) => U(e, `getIsVisible`, J));
}
function Wa(e, t) {
    B(e, `columnVisibility`, t);
}
function Ga(e, t) {
    Wa(
        e,
        t ? L() : Object.assign(L(), I(e.initialState.columnVisibility ?? {})),
    );
}
function Ka(e, t) {
    t ??= !qa(e);
    let n = L(),
        r = e.getAllLeafColumns();
    for (let e = 0; e < r.length; e++) {
        let i = r[e];
        n[i.id] = t || !Ra(i);
    }
    Wa(e, n);
}
function qa(e) {
    return !e.getAllLeafColumns().some((e) => !U(e, `getIsVisible`, J));
}
function Ja(e) {
    return e.getAllLeafColumns().some((e) => U(e, `getIsVisible`, J));
}
function Ya(e) {
    return (t) => {
        Ka(e, t.target.checked);
    };
}
var Xa = {
    getInitialState: (e) => ({ columnVisibility: Ia(), ...e }),
    getDefaultTableOptions: (e) => ({
        onColumnVisibilityChange: z(`columnVisibility`, e),
    }),
    assignColumnPrototype: (e, t) => {
        H(`columnVisibilityFeature`, e, t, {
            column_getIsVisible: {
                fn: (e) => J(e),
                memoDeps: (e) => [
                    t.options.columns,
                    t.atoms.columnVisibility?.get(),
                    e.columns,
                ],
            },
            column_getCanHide: { fn: (e) => Ra(e) },
            column_getToggleVisibilityHandler: { fn: (e) => za(e) },
            column_toggleVisibility: { fn: (e, t) => La(e, t) },
        });
    },
    assignRowPrototype: (e, t) => {
        H(`columnVisibilityFeature`, e, t, {
            row_getVisibleCells: {
                fn: (e) => Ba(e),
                memoDeps: (e) => [
                    e.getAllCells(),
                    t.atoms.columnPinning?.get(),
                    t.atoms.columnVisibility?.get(),
                ],
            },
            row_getVisibleCellsByColumnId: {
                fn: (e) => Va(e),
                memoDeps: (e) => [
                    e.getAllCells(),
                    t.atoms.columnVisibility?.get(),
                ],
            },
        });
    },
    constructTableAPIs: (e) => {
        V(`columnVisibilityFeature`, e, {
            table_getVisibleFlatColumns: {
                fn: () => Ha(e),
                memoDeps: () => [
                    e.atoms.columnVisibility?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.columns,
                    e.options.groupedColumnMode,
                ],
            },
            table_getVisibleLeafColumns: {
                fn: () => Ua(e),
                memoDeps: () => [
                    e.atoms.columnVisibility?.get(),
                    e.atoms.columnOrder?.get(),
                    e.atoms.grouping?.get(),
                    e.options.columns,
                    e.options.groupedColumnMode,
                ],
            },
            table_setColumnVisibility: { fn: (t) => Wa(e, t) },
            table_resetColumnVisibility: { fn: (t) => Ga(e, t) },
            table_toggleAllColumnsVisible: { fn: (t) => Ka(e, t) },
            table_getIsAllColumnsVisible: { fn: () => qa(e) },
            table_getIsSomeColumnsVisible: { fn: () => Ja(e) },
            table_getToggleAllColumnsVisibilityHandler: { fn: () => Ya(e) },
        });
    },
};
function Y(e) {
    let t = Object.assign((e, n, r, i) => {
        let a = e.getValue(n),
            o = t.resolveDataValue ? t.resolveDataValue(a) : a;
        return t.filter(o, r, e, n, i);
    }, e);
    return t;
}
var Za = Y({ filter: (e, t) => e === t, autoRemove: (e) => X(e) }),
    Qa = Y({ filter: (e, t) => e == t, autoRemove: (e) => X(e) }),
    $a = Y({
        filter: (e, t) => !!e?.includes(t),
        autoRemove: (e) => X(e),
        resolveFilterValue: (e) => String(e),
        resolveDataValue: (e) => (e == null ? void 0 : String(e)),
    }),
    eo = Y({
        filter: (e, t) => !!e?.includes(t),
        autoRemove: (e) => X(e),
        resolveFilterValue: (e) => String(e).toLowerCase(),
        resolveDataValue: (e) => (e == null ? void 0 : String(e).toLowerCase()),
    }),
    to = Y({
        filter: (e, t) => e === t,
        autoRemove: (e) => X(e),
        resolveFilterValue: (e) => String(e).toLowerCase(),
        resolveDataValue: (e) => (e == null ? void 0 : String(e).toLowerCase()),
    }),
    no = Y({
        filter: (e, t) => e === t,
        autoRemove: (e) => X(e),
        resolveFilterValue: (e) => String(e),
        resolveDataValue: (e) => (e == null ? void 0 : String(e)),
    }),
    ro = Y({
        filter: (e, t) => {
            if (typeof e != `number` || Number.isNaN(e)) return !1;
            let [n, r] = t;
            return e >= n && e <= r;
        },
        resolveFilterValue: (e) => {
            let [t, n] = e,
                r = typeof t == `number` ? t : parseFloat(t),
                i = typeof n == `number` ? n : parseFloat(n),
                a = t === null || Number.isNaN(r) ? -1 / 0 : r,
                o = n === null || Number.isNaN(i) ? 1 / 0 : i;
            if (a > o) {
                let e = a;
                ((a = o), (o = e));
            }
            return [a, o];
        },
        autoRemove: (e) => X(e) || (Array.isArray(e) && X(e[0]) && X(e[1])),
    }),
    io = Y({
        filter: (e, t) => {
            if (typeof e != `string` && !Array.isArray(e)) return !1;
            for (let n = 0; n < t.length; n++) if (e.includes(t[n])) return !0;
            return !1;
        },
        autoRemove: (e) => X(e) || !e?.length,
    }),
    ao = Y({
        filter: (e, t) => {
            if (!Array.isArray(e)) return !1;
            for (let n = 0; n < t.length; n++) if (!e.includes(t[n])) return !1;
            return !0;
        },
        autoRemove: (e) => X(e) || !e?.length,
    }),
    oo = Y({
        filter: (e, t) => {
            if (!Array.isArray(e)) return !1;
            for (let n = 0; n < t.length; n++) if (e.includes(t[n])) return !0;
            return !1;
        },
        autoRemove: (e) => X(e) || !e?.length,
    });
function X(e) {
    return e == null || e === ``;
}
function so(e) {
    return (
        (e.columnDef.enableGlobalFilter ?? !0) &&
        (e.table.options.enableGlobalFilter ?? !0) &&
        (e.table.options.enableFilters ?? !0) &&
        (e.table.options.getColumnCanGlobalFilter?.(e) ?? !0) &&
        !!e.accessorFn
    );
}
function co() {
    return eo;
}
function lo(e) {
    let { globalFilterFn: t } = e.options,
        n = e._rowModelFns.filterFns;
    return ke(t) ? t : t === `auto` ? co() : n?.[t];
}
function uo(e, t) {
    e.options.onGlobalFilterChange?.(t);
}
function fo(e, t) {
    uo(e, t ? void 0 : I(e.initialState.globalFilter));
}
var po = {
    getInitialState: (e) => ({ globalFilter: void 0, ...e }),
    getDefaultTableOptions: (e) => ({
        onGlobalFilterChange: z(`globalFilter`, e),
        globalFilterFn: `auto`,
        getColumnCanGlobalFilter: (t) => {
            if (
                `enableGlobalFilter` in t.columnDef &&
                t.columnDef.enableGlobalFilter === !0
            )
                return !0;
            let n = e
                .getCoreRowModel()
                .flatRows.find(
                    (e) => e.getAllCellsByColumnId()[t.id]?.getValue() != null,
                )
                ?.getAllCellsByColumnId()
                [t.id]?.getValue();
            return typeof n == `string` || typeof n == `number`;
        },
    }),
    assignColumnPrototype: (e, t) => {
        H(`globalFilteringFeature`, e, t, {
            column_getCanGlobalFilter: { fn: (e) => so(e) },
        });
    },
    constructTableAPIs: (e) => {
        V(`globalFilteringFeature`, e, {
            table_getGlobalAutoFilterFn: { fn: () => co() },
            table_getGlobalFilterFn: { fn: () => lo(e) },
            table_setGlobalFilter: { fn: (t) => uo(e, t) },
            table_resetGlobalFilter: { fn: (t) => fo(e, t) },
        });
    },
};
function mo() {
    return L();
}
function ho(e) {
    e.atoms.expanded &&
        (e.options.autoResetAll ??
            e.options.autoResetExpanded ??
            !e.options.manualExpanding) &&
        e._reactivity.schedule(() => vo(e));
}
function go(e, t) {
    e.options.onExpandedChange?.(t);
}
function _o(e, t) {
    let n = e.atoms.expanded?.get() ?? {};
    if (t ?? !So(e)) {
        if (n === !0 || !yo(e)) return;
        go(e, !0);
    } else {
        if (n !== !0 && !Object.keys(n).length) return;
        go(e, L());
    }
}
function vo(e, t) {
    let n = e.initialState.expanded;
    B(e, `expanded`, t ? L() : n === !0 || Object.assign(L(), I(n ?? {})));
}
function yo(e) {
    return e.getPrePaginatedRowModel().flatRows.some((e) => Do(e));
}
function bo(e) {
    return (t) => {
        _o(e);
    };
}
function xo(e) {
    let t = e.atoms.expanded?.get() ?? {};
    return t === !0 || Object.values(t).some(Boolean);
}
function So(e) {
    let t = e.atoms.expanded?.get() ?? {};
    if (t === !0) return !0;
    if (!Object.keys(t).length) return !1;
    let n = e.getRowModel().flatRows.filter((e) => Do(e));
    return !(!n.length || n.some((e) => !To(e)));
}
function Co(e) {
    let t = 0,
        n = e.atoms.expanded?.get();
    return (
        (n === !0
            ? Object.values(e.getRowModel().rowsById)
                  .filter((e) => Do(e))
                  .map((e) => e.id)
            : Object.keys(n ?? {})
        ).forEach((e) => {
            let n = e.split(`.`);
            t = Math.max(t, n.length);
        }),
        t
    );
}
function wo(e, t) {
    let n = e.table.atoms.expanded?.get() ?? {},
        r = n === !0 || Eo(n, e.id),
        i = t ?? !r;
    i !== r &&
        (!i || Do(e)) &&
        go(e.table, (t) => {
            let n = t === !0 || Eo(t, e.id),
                r = L();
            if (
                (t === !0
                    ? Object.values(e.table.getRowModel().rowsById).forEach(
                          (e) => {
                              Do(e) && (r[e.id] = !0);
                          },
                      )
                    : (r = Object.assign(L(), t)),
                !n && i)
            )
                return ((r[e.id] = !0), r);
            if (n && !i) {
                let t = L(),
                    n = Object.keys(r);
                for (let i = 0; i < n.length; i++) {
                    let a = n[i];
                    a !== e.id && r[a] && (t[a] = !0);
                }
                return t;
            }
            return t;
        });
}
function To(e) {
    let t = e.table.atoms.expanded?.get() ?? {};
    return !!(
        e.table.options.getIsRowExpanded?.(e) ??
        (t === !0 || Eo(t, e.id))
    );
}
function Eo(e, t) {
    return !!(e && e !== !0 && R(e, t) && e[t]);
}
function Do(e) {
    return (
        e.table.options.getRowCanExpand?.(e) ??
        ((e.table.options.enableExpanding ?? !0) && !!e.subRows.length)
    );
}
function Oo(e) {
    let t = !0,
        n = e;
    for (; t && n.parentId;)
        ((n = e.table.getRow(n.parentId, !0)), (t = To(n)));
    return t;
}
function ko(e) {
    let t = Do(e);
    return () => {
        t && wo(e);
    };
}
function Ao(e) {
    let t = [],
        n = (e) => {
            (t.push(e), e.subRows.length && To(e) && e.subRows.forEach(n));
        };
    return (
        e.rows.forEach(n),
        { rows: t, flatRows: e.flatRows, rowsById: e.rowsById }
    );
}
var jo = {
        getInitialState: (e) => ({ expanded: mo(), ...e }),
        getDefaultTableOptions: (e) => ({
            onExpandedChange: z(`expanded`, e),
            paginateExpandedRows: !0,
        }),
        assignRowPrototype: (e, t) => {
            H(`rowExpandingFeature`, e, t, {
                row_toggleExpanded: { fn: (e, t) => wo(e, t) },
                row_getIsExpanded: { fn: (e) => To(e) },
                row_getCanExpand: { fn: (e) => Do(e) },
                row_getIsAllParentsExpanded: { fn: (e) => Oo(e) },
                row_getToggleExpandedHandler: { fn: (e) => ko(e) },
            });
        },
        constructTableAPIs: (e) => {
            V(`rowExpandingFeature`, e, {
                table_autoResetExpanded: { fn: () => ho(e) },
                table_setExpanded: { fn: (t) => go(e, t) },
                table_toggleAllRowsExpanded: { fn: (t) => _o(e, t) },
                table_resetExpanded: { fn: (t) => vo(e, t) },
                table_getCanSomeRowsExpand: { fn: () => yo(e) },
                table_getToggleAllRowsExpandedHandler: { fn: () => bo(e) },
                table_getIsSomeRowsExpanded: { fn: () => xo(e) },
                table_getIsAllRowsExpanded: { fn: () => So(e) },
                table_getExpandedDepth: { fn: () => Co(e) },
                table__expandRows: { fn: Ao },
            });
        },
    },
    Mo = 0,
    No = 10;
function Po() {
    return { pageIndex: Mo, pageSize: No };
}
function Fo(e) {
    if (
        e.options.autoResetAll ??
        e.options.autoResetPageIndex ??
        !e.options.manualPagination
    ) {
        if ((e.atoms.pagination?.get()?.pageIndex ?? Mo) === Mo) return;
        zo(e, !0);
    }
}
function Io(e, t) {
    B(e, `pagination`, t);
}
function Lo(e, t) {
    Io(e, t ? Po() : I(e.initialState.pagination ?? Po()));
}
function Ro(e, t) {
    Io(e, (n) => {
        let r = Se(t, n.pageIndex),
            i =
                e.options.pageCount === void 0 || e.options.pageCount === -1
                    ? 2 ** 53 - 1
                    : e.options.pageCount - 1;
        return ((r = Math.max(0, Math.min(r, i))), { ...n, pageIndex: r });
    });
}
function zo(e, t) {
    Ro(e, t ? Mo : (e.initialState.pagination?.pageIndex ?? Mo));
}
function Bo(e, t) {
    Vo(e, t ? No : (e.initialState.pagination?.pageSize ?? No));
}
function Vo(e, t) {
    Io(e, (e) => {
        let n = Math.max(1, Se(t, e.pageSize)),
            r = e.pageSize === 1 / 0 ? 0 : e.pageSize * e.pageIndex,
            i = n === 1 / 0 ? 0 : Math.floor(r / n);
        return { ...e, pageIndex: i, pageSize: n };
    });
}
function Ho(e) {
    let t = Xo(e),
        n = [];
    return (t && t > 0 && (n = [...Array(t)].fill(null).map((e, t) => t)), n);
}
function Uo(e) {
    return (e.atoms.pagination?.get()?.pageIndex ?? 0) > 0;
}
function Wo(e) {
    let t = e.atoms.pagination?.get()?.pageIndex ?? Mo,
        n = Xo(e);
    return n === -1 || (n !== 0 && t < n - 1);
}
function Go(e) {
    let t = e.atoms.pagination?.get()?.pageIndex ?? Mo,
        n = Xo(e);
    return Number.isFinite(n) && n > 0 && t < n - 1;
}
function Ko(e) {
    return Ro(e, (e) => e - 1);
}
function qo(e) {
    return Ro(e, (e) => e + 1);
}
function Jo(e) {
    return Ro(e, 0);
}
function Yo(e) {
    let t = Xo(e);
    if (!(!Number.isFinite(t) || t <= 0)) return Ro(e, t - 1);
}
function Xo(e) {
    let t = e.options.pageCount;
    if (t != null) return t;
    let n = Zo(e),
        r = e.atoms.pagination?.get()?.pageSize ?? No;
    return r === 1 / 0 && Number.isFinite(n) && n > 0 ? 1 : Math.ceil(n / r);
}
function Zo(e) {
    return e.options.rowCount ?? e.getPrePaginatedRowModel().rows.length;
}
var Qo = {
    getInitialState: (e) => ({
        ...e,
        pagination: { ...Po(), ...e.pagination },
    }),
    getDefaultTableOptions: (e) => ({ onPaginationChange: z(`pagination`, e) }),
    constructTableAPIs: (e) => {
        V(`rowPaginationFeature`, e, {
            table_autoResetPageIndex: { fn: () => Fo(e) },
            table_setPagination: { fn: (t) => Io(e, t) },
            table_resetPagination: { fn: (t) => Lo(e, t) },
            table_setPageIndex: { fn: (t) => Ro(e, t) },
            table_resetPageIndex: { fn: (t) => zo(e, t) },
            table_setPageSize: { fn: (t) => Vo(e, t) },
            table_getPageCount: { fn: () => Xo(e) },
            table_resetPageSize: { fn: (t) => Bo(e, t) },
            table_getPageOptions: { fn: () => Ho(e) },
            table_getCanPreviousPage: { fn: () => Uo(e) },
            table_getCanNextPage: { fn: () => Wo(e) },
            table_getCanLastPage: { fn: () => Go(e) },
            table_previousPage: { fn: () => Ko(e) },
            table_nextPage: { fn: () => qo(e) },
            table_firstPage: { fn: () => Jo(e) },
            table_lastPage: { fn: () => Yo(e) },
            table_getRowCount: { fn: () => Zo(e) },
        });
    },
};
function $o() {
    return { top: [], bottom: [] };
}
function es(e, t) {
    B(e, `rowPinning`, t);
}
function ts(e, t) {
    es(e, t ? $o() : I(e.initialState.rowPinning ?? $o()));
}
function ns(e, t) {
    let n = e.atoms.rowPinning?.get();
    return t ? !!n?.[t].length : !!(n?.top.length || n?.bottom.length);
}
function rs(e, t) {
    let n = e.getRowModel().rows,
        r = e.atoms.rowPinning?.get()?.[t] ?? [],
        i = e.options.keepPinnedRows ?? !0,
        a = [];
    for (let o = 0; o < r.length; o++) {
        let s = r[o],
            c;
        if (i) {
            let t =
                e.getPrePaginatedRowModel().rowsById[s] ??
                e.getCoreRowModel().rowsById[s];
            t && Ye(t) && (c = t);
        } else c = n.find((e) => e.id === s);
        c && ((c.position = t), a.push(c));
    }
    return a;
}
function is(e) {
    return rs(e, `top`);
}
function as(e) {
    return rs(e, `bottom`);
}
function os(e) {
    let { top: t, bottom: n } = e.atoms.rowPinning?.get() ?? $o(),
        r = e.getRowModel().rows,
        i = new Set([...t, ...n]);
    return r.filter((e) => !i.has(e.id));
}
function ss(e) {
    let { enableRowPinning: t } = e.table.options;
    return typeof t == `function` ? t(e) : (t ?? !0);
}
function cs(e) {
    let { top: t, bottom: n } = e.table.atoms.rowPinning?.get() ?? $o();
    return t.includes(e.id) ? `top` : n.includes(e.id) ? `bottom` : !1;
}
function ls(e) {
    let t = cs(e);
    return t
        ? (t === `top`
              ? U(e.table, `getTopRows`, is)
              : U(e.table, `getBottomRows`, as)
          )
              .map(({ id: e }) => e)
              .indexOf(e.id)
        : -1;
}
function us(e, t, n, r) {
    let i = n ? e.getLeafRows().map(({ id: e }) => e) : [],
        a = r ? e.getParentRows().map(({ id: e }) => e) : [],
        o = new Set([...a, e.id, ...i]);
    es(e.table, (e) =>
        t === `bottom`
            ? {
                  top: e.top.filter((e) => !o.has(e)),
                  bottom: [
                      ...e.bottom.filter((e) => !o.has(e)),
                      ...Array.from(o),
                  ],
              }
            : t === `top`
              ? {
                    top: [...e.top.filter((e) => !o.has(e)), ...Array.from(o)],
                    bottom: e.bottom.filter((e) => !o.has(e)),
                }
              : {
                    top: e.top.filter((e) => !o.has(e)),
                    bottom: e.bottom.filter((e) => !o.has(e)),
                },
    );
}
var ds = {
    getInitialState: (e) => ({
        ...e,
        rowPinning: { ...$o(), ...e.rowPinning },
    }),
    getDefaultTableOptions: (e) => ({ onRowPinningChange: z(`rowPinning`, e) }),
    assignRowPrototype: (e, t) => {
        H(`rowPinningFeature`, e, t, {
            row_getCanPin: { fn: (e) => ss(e) },
            row_getIsPinned: { fn: (e) => cs(e) },
            row_getPinnedIndex: {
                fn: (e) => ls(e),
                memoDeps: (e) => [
                    e.table.getRowModel().rows,
                    e.table.atoms.rowPinning?.get(),
                ],
            },
            row_pin: { fn: (e, t, n, r) => us(e, t, n, r) },
        });
    },
    constructTableAPIs: (e) => {
        V(`rowPinningFeature`, e, {
            table_setRowPinning: { fn: (t) => es(e, t) },
            table_resetRowPinning: { fn: (t) => ts(e, t) },
            table_getIsSomeRowsPinned: { fn: (t) => ns(e, t) },
            table_getTopRows: {
                fn: () => is(e),
                memoDeps: () => [
                    e.getRowModel().rows,
                    e.atoms.rowPinning?.get()?.top,
                ],
            },
            table_getBottomRows: {
                fn: () => as(e),
                memoDeps: () => [
                    e.getRowModel().rows,
                    e.atoms.rowPinning?.get()?.bottom,
                ],
            },
            table_getCenterRows: {
                fn: () => os(e),
                memoDeps: () => [
                    e.getRowModel().rows,
                    e.atoms.rowPinning?.get(),
                ],
            },
        });
    },
};
function fs() {
    return L();
}
function ps(e, t) {
    e.options.onRowSelectionChange?.(t);
}
function ms(e, t) {
    ((e._lastSelectedRowId = null),
        ps(
            e,
            t ? L() : Object.assign(L(), I(e.initialState.rowSelection ?? {})),
        ));
}
function hs(e, t, n) {
    ((e._lastSelectedRowId = null),
        ps(e, (r) => {
            if (
                ((t = t === void 0 ? !U(e, `getIsAllRowsSelected`, Ss) : t),
                n?.deselectAll && !t)
            )
                return L();
            let i = Object.assign(L(), r),
                a = e.getPreGroupedRowModel().flatRows;
            if (t) {
                let e = new Map();
                a.forEach((t) => {
                    Ls(t, e) && (i[t.id] = !0);
                });
            } else
                a.forEach((e) => {
                    Z(e) && delete i[e.id];
                });
            return i;
        }));
}
function gs(e, t, n) {
    ((e._lastSelectedRowId = null),
        ps(e, (r) => {
            let i = t === void 0 ? !U(e, `getIsAllPageRowsSelected`, Cs) : t;
            if (n?.deselectAll && !i) return L();
            let a = Object.assign(L(), r);
            return (
                e.getRowModel().rows.forEach((t) => {
                    Is(a, t.id, i, !0, e, !0);
                }),
                a
            );
        }));
}
function _s(e) {
    return e.getCoreRowModel();
}
function vs(e) {
    let t = e.getCoreRowModel();
    return U(e, `getIsSomeRowsSelected`, ws)
        ? Bs(t, e)
        : { rows: [], flatRows: [], rowsById: L() };
}
function ys(e) {
    let t = e.getFilteredRowModel();
    return U(e, `getIsSomeRowsSelected`, ws)
        ? Bs(t, e)
        : { rows: [], flatRows: [], rowsById: L() };
}
function bs(e) {
    let t = e.getSortedRowModel();
    return U(e, `getIsSomeRowsSelected`, ws)
        ? Bs(t, e)
        : { rows: [], flatRows: [], rowsById: L() };
}
function xs(e) {
    return Object.keys(e.atoms.rowSelection?.get() ?? {});
}
function Ss(e) {
    let t = e.getFilteredRowModel().flatRows,
        n = e.atoms.rowSelection?.get() ?? {},
        r = !!(t.length && Object.keys(n).length);
    if (r) {
        let e = new Map();
        t.some((t) => !Vs(t, n) && Ls(t, e)) && (r = !1);
    }
    return r;
}
function Cs(e) {
    let t = e.getPaginatedRowModel().flatRows,
        n = e.atoms.rowSelection?.get() ?? {},
        r = new Map(),
        i = !1;
    for (let e = 0; e < t.length; e++) {
        let a = t[e];
        if (Vs(a, n)) !i && Ls(a, r) && (i = !0);
        else if (Ls(a, r)) return !1;
    }
    return i;
}
function ws(e) {
    return U(e, `getSelectedRowIds`, xs).length > 0;
}
function Ts(e) {
    return e
        .getPaginatedRowModel()
        .flatRows.filter((e) => Z(e))
        .some((e) => ks(e) || U(e, `getIsSomeSelected`, As));
}
function Es(e) {
    return (t) => {
        hs(e, t.target.checked);
    };
}
function Ds(e) {
    return (t) => {
        gs(e, t.target.checked);
    };
}
function Os(e, t, n) {
    let r = ks(e);
    ps(e.table, (i) => {
        t = t === void 0 ? !r : t;
        let a = Object.assign(L(), i);
        return (
            Is(a, e.id, t, (n?.selectChildren ?? !0) && Ns(e), e.table),
            !t && n?.deselectParents && Rs(a, e),
            a
        );
    });
}
function ks(e) {
    return Vs(e, e.table.atoms.rowSelection?.get() ?? {});
}
function As(e) {
    return Hs(e) === `some`;
}
function js(e) {
    return Hs(e) === `all`;
}
function Z(e) {
    let t = e.table.options;
    return typeof t.enableRowSelection == `function`
        ? t.enableRowSelection(e)
        : (t.enableRowSelection ?? !0);
}
function Ms(e) {
    let t = e.table.options;
    return typeof t.enableSubRowSelection == `function`
        ? t.enableSubRowSelection(e)
        : (t.enableSubRowSelection ?? !0);
}
function Ns(e) {
    let t = e.table.options;
    return typeof t.enableMultiRowSelection == `function`
        ? t.enableMultiRowSelection(e)
        : (t.enableMultiRowSelection ?? !0);
}
function Ps(e, t) {
    let n = Z(e);
    return (r) => {
        if (!n) return;
        let i = r,
            a = e.table,
            o = i.target.checked,
            s = a._lastSelectedRowId;
        ((a.options.enableRowRangeSelection !== !1 &&
            s !== null &&
            Ns(e) &&
            (a.options.isRowRangeSelectionEvent?.(r) ?? !1) &&
            Fs(e, s, o, t)) ||
            Os(e, o, t),
            (a._lastSelectedRowId = e.id));
    };
}
function Fs(e, t, n, r) {
    let i = r?.selectChildren ?? !0,
        a = e.table,
        o = a.getRowsInDisplayOrder(),
        s =
            a.getPrePaginatedRowModel().rowsById[t] ??
            a.getCoreRowModel().rowsById[t];
    if (!s) return !1;
    let c = s.getDisplayIndex(),
        l = e.getDisplayIndex(),
        u = o[c],
        d = o[l];
    if (
        c < 0 ||
        l < 0 ||
        c >= o.length ||
        l >= o.length ||
        u?.id !== s.id ||
        d?.id !== e.id ||
        !Ns(s) ||
        !Ns(e)
    )
        return !1;
    let f = Math.min(c, l),
        p = Math.max(c, l);
    return (
        ps(a, (e) => {
            let t = Object.assign(L(), e);
            for (let e = f; e <= p; e++) {
                let s = o[e];
                Z(s) &&
                    Ns(s) &&
                    (Is(t, s.id, n, i, a),
                    !n && r?.deselectParents && Rs(t, s));
            }
            return t;
        }),
        !0
    );
}
function Is(e, t, n, r, i, a) {
    let o = i.getRow(t, !0);
    (n
        ? (Ns(o) || Object.keys(e).forEach((t) => delete e[t]),
          Z(o) && (e[t] = !0))
        : (!a || Z(o)) && delete e[t],
        r &&
            o.subRows.length &&
            Ms(o) &&
            o.subRows.forEach((t) => Is(e, t.id, n, r, i, a)));
}
function Ls(e, t) {
    if (!Z(e)) return !1;
    let n = e.table;
    if (n.options.enableSubRowSelection === !0) return !0;
    let r = e.parentId;
    if (r === void 0) return !0;
    let i = t.get(r);
    if (i !== void 0) return i;
    let a = n.getCoreRowModel().rowsById,
        o = [],
        s = !0,
        c = r;
    for (; c !== void 0;) {
        let e = t.get(c);
        if (e !== void 0) {
            s = e;
            break;
        }
        o.push(c);
        let r = a[c] ?? n.getRow(c, !0);
        if (!Ms(r)) {
            s = !1;
            break;
        }
        c = r.parentId;
    }
    return (o.forEach((e) => t.set(e, s)), s);
}
function Rs(e, t) {
    let n = t.table.getCoreRowModel().rowsById,
        r = t.parentId;
    for (; r !== void 0;)
        (delete e[r], (r = (n[r] ?? t.table.getRow(r, !0)).parentId));
}
function zs(e, t, n, r) {
    let i = [];
    for (let a = 0; a < e.length; a++) {
        let o = e[a],
            s = Vs(o, t);
        if ((s && (n.push(o), (r[o.id] = o)), o.subRows.length)) {
            let e = zs(o.subRows, t, n, r);
            if (s) {
                let t = Object.create(Object.getPrototypeOf(o));
                (Ce(t, o), (t.subRows = e), i.push(t));
            }
        } else s && i.push(o);
    }
    return i;
}
function Bs(e, t) {
    let n = [],
        r = L(),
        i = t.atoms.rowSelection?.get() ?? {};
    return { rows: zs(e.rows, i, n, r), flatRows: n, rowsById: r };
}
function Vs(e, t) {
    return !!(R(t, e.id) && t[e.id]);
}
function Hs(e) {
    if (!e.subRows.length) return !1;
    let t = e.table.atoms.rowSelection?.get() ?? {},
        n = !1,
        r = !0,
        i = !1;
    for (let a = 0; a < e.subRows.length; a++) {
        let o = e.subRows[a];
        if (n && !r) break;
        if (
            (Z(o) && ((i = !0), Vs(o, t) ? (n = !0) : (r = !1)),
            o.subRows.length)
        ) {
            let e = Hs(o);
            e === `all`
                ? ((n = !0), (i = !0))
                : e === `some`
                  ? ((n = !0), (r = !1), (i = !0))
                  : (r = !1);
        }
    }
    return i ? (r ? `all` : n ? `some` : !1) : !1;
}
var Us = {
        initTableInstanceData: (e) => {
            e._lastSelectedRowId = null;
        },
        resetTableInstanceData: (e) => {
            e._lastSelectedRowId = null;
        },
        getInitialState: (e) => ({ rowSelection: fs(), ...e }),
        getDefaultTableOptions: (e) => ({
            onRowSelectionChange: z(`rowSelection`, e),
            enableRowSelection: !0,
            enableMultiRowSelection: !0,
            enableRowRangeSelection: !0,
            enableSubRowSelection: !0,
            isRowRangeSelectionEvent: (e) => {
                let t = e;
                return !!(t.shiftKey || t.nativeEvent?.shiftKey);
            },
        }),
        assignRowPrototype: (e, t) => {
            H(`rowSelectionFeature`, e, t, {
                row_toggleSelected: { fn: (e, t, n) => Os(e, t, n) },
                row_getIsSelected: { fn: (e) => ks(e) },
                row_getIsSomeSelected: {
                    fn: (e) => As(e),
                    memoDeps: (e) => [
                        e.subRows,
                        e.table.atoms.rowSelection?.get(),
                        e.table.options.enableRowSelection,
                    ],
                },
                row_getIsAllSubRowsSelected: {
                    fn: (e) => js(e),
                    memoDeps: (e) => [
                        e.subRows,
                        e.table.atoms.rowSelection?.get(),
                        e.table.options.enableRowSelection,
                    ],
                },
                row_getCanSelect: { fn: (e) => Z(e) },
                row_getCanSelectSubRows: { fn: (e) => Ms(e) },
                row_getCanMultiSelect: { fn: (e) => Ns(e) },
                row_getToggleSelectedHandler: { fn: (e, t) => Ps(e, t) },
            });
        },
        constructTableAPIs: (e) => {
            V(`rowSelectionFeature`, e, {
                table_setRowSelection: { fn: (t) => ps(e, t) },
                table_resetRowSelection: { fn: (t) => ms(e, t) },
                table_toggleAllRowsSelected: { fn: (t, n) => hs(e, t, n) },
                table_toggleAllPageRowsSelected: { fn: (t, n) => gs(e, t, n) },
                table_getPreSelectedRowModel: { fn: () => _s(e) },
                table_getSelectedRowModel: {
                    fn: () => vs(e),
                    memoDeps: () => [
                        e.atoms.rowSelection?.get(),
                        e.getCoreRowModel(),
                    ],
                },
                table_getFilteredSelectedRowModel: {
                    fn: () => ys(e),
                    memoDeps: () => [
                        e.atoms.rowSelection?.get(),
                        e.getFilteredRowModel(),
                    ],
                },
                table_getGroupedSelectedRowModel: {
                    fn: () => bs(e),
                    memoDeps: () => [
                        e.atoms.rowSelection?.get(),
                        e.getSortedRowModel(),
                    ],
                },
                table_getSelectedRowIds: {
                    fn: () => xs(e),
                    memoDeps: () => [e.atoms.rowSelection?.get()],
                },
                table_getIsAllRowsSelected: {
                    fn: () => Ss(e),
                    memoDeps: () => [
                        e.atoms.rowSelection?.get(),
                        e.getFilteredRowModel(),
                        e.options.enableRowSelection,
                        e.options.enableSubRowSelection,
                    ],
                },
                table_getIsAllPageRowsSelected: {
                    fn: () => Cs(e),
                    memoDeps: () => [
                        e.atoms.rowSelection?.get(),
                        e.getPaginatedRowModel(),
                        e.options.enableRowSelection,
                        e.options.enableSubRowSelection,
                    ],
                },
                table_getIsSomeRowsSelected: {
                    fn: () => ws(e),
                    memoDeps: () => [e.atoms.rowSelection?.get()],
                },
                table_getIsSomePageRowsSelected: {
                    fn: () => Ts(e),
                    memoDeps: () => [
                        e.atoms.rowSelection?.get(),
                        e.getPaginatedRowModel(),
                        e.options.enableRowSelection,
                    ],
                },
                table_getToggleAllRowsSelectedHandler: { fn: () => Es(e) },
                table_getToggleAllPageRowsSelectedHandler: { fn: () => Ds(e) },
            });
        },
    },
    Ws = /([0-9]+)/gm;
function Gs(e) {
    let t = Object.assign((e, n, r) => {
        let i = e.getValue(r),
            a = n.getValue(r),
            o = t.resolveDataValue;
        return (o && ((i = o(i)), (a = o(a))), t.sort(i, a, e, n, r));
    }, e);
    return t;
}
var Ks = Gs({
        resolveDataValue: (e) => ec(e).toLowerCase(),
        sort: (e, t) => tc(e, t),
    }),
    qs = Gs({ resolveDataValue: (e) => ec(e), sort: (e, t) => tc(e, t) }),
    Js = Gs({
        resolveDataValue: (e) => ec(e).toLowerCase(),
        sort: (e, t) => Qs(e, t),
    }),
    Ys = Gs({ resolveDataValue: (e) => ec(e), sort: (e, t) => Qs(e, t) }),
    Xs = Gs({
        resolveDataValue: (e) => $s(e),
        sort: (e, t) => (e > t ? 1 : e < t ? -1 : 0),
    }),
    Zs = Gs({ sort: (e, t) => Qs(e, t) });
function Qs(e, t) {
    return e === t ? 0 : e > t ? 1 : -1;
}
function $s(e) {
    return e instanceof Date ? e.getTime() : e;
}
function ec(e) {
    return typeof e == `number`
        ? isNaN(e) || e === 1 / 0 || e === -1 / 0
            ? ``
            : String(e)
        : typeof e == `string`
          ? e
          : ``;
}
function tc(e, t) {
    let n = 0,
        r = 0,
        i = e.length,
        a = t.length;
    for (; n < i && r < a;) {
        let i = nc(e.charCodeAt(n)),
            a = nc(t.charCodeAt(r)),
            o = rc(e, n, i),
            s = rc(t, r, a);
        if (!i && !a) {
            let i = ic(e, n, o, t, r, s);
            if (i) return i;
            ((n = o), (r = s));
            continue;
        }
        if (i !== a) return i ? 1 : -1;
        let c = ac(e, n, o, t, r, s);
        if (c) return c;
        ((n = o), (r = s));
    }
    return sc(e, n) - sc(t, r);
}
function nc(e) {
    return e >= 48 && e <= 57;
}
function rc(e, t, n) {
    let r = t + 1;
    for (; r < e.length && nc(e.charCodeAt(r)) === n;) r++;
    return r;
}
function ic(e, t, n, r, i, a) {
    let o = n - t,
        s = a - i,
        c = o < s ? o : s;
    for (let n = 0; n < c; n++) {
        let a = e.charCodeAt(t + n),
            o = r.charCodeAt(i + n);
        if (a > o) return 1;
        if (o > a) return -1;
    }
    return o > s ? 1 : s > o ? -1 : 0;
}
function ac(e, t, n, r, i, a) {
    let o = t;
    for (; o < n && e.charCodeAt(o) === 48;) o++;
    let s = i;
    for (; s < a && r.charCodeAt(s) === 48;) s++;
    let c = n - o,
        l = a - s;
    if (c === 0 && l === 0) return 0;
    if (c <= 15 && l <= 15) {
        let t = oc(e, o, n),
            i = oc(r, s, a);
        return t > i ? 1 : i > t ? -1 : 0;
    }
    let u = parseInt(e.slice(t, n), 10),
        d = parseInt(r.slice(i, a), 10);
    return u > d ? 1 : d > u ? -1 : 0;
}
function oc(e, t, n) {
    let r = 0;
    for (let i = t; i < n; i++) r = r * 10 + e.charCodeAt(i) - 48;
    return r;
}
function sc(e, t) {
    let n = 0,
        r = t;
    for (; r < e.length;) (n++, (r = rc(e, r, nc(e.charCodeAt(r)))));
    return n;
}
function cc() {
    return [];
}
function lc(e, t) {
    B(e, `sorting`, t);
}
function uc(e, t) {
    lc(e, t ? [] : I(e.initialState.sorting ?? []));
}
function dc(e) {
    e.atoms.sorting &&
        (e.options.autoResetAll ?? e.options.autoResetSorting ?? !1) &&
        uc(e);
}
function fc(e) {
    let t = e.table._rowModelFns.sortFns,
        n = e.table.getFilteredRowModel().flatRows.slice(0, 10),
        r,
        i = !1;
    for (let t = 0; t < n.length; t++) {
        let a = n[t].getValue(e.id);
        if (Object.prototype.toString.call(a) === `[object Date]`) {
            r = `datetime`;
            break;
        }
        if (typeof a == `string` && ((i = !0), a.split(Ws).length > 1)) {
            r = `alphanumeric`;
            break;
        }
    }
    if ((!r && i && (r = `text`), r)) {
        let e = t?.[r];
        if ((e || (r === `alphanumeric` && (e = t?.text)), e)) return e;
    }
    return Zs;
}
function pc(e) {
    let t = e.table.getFilteredRowModel().flatRows.slice(0, 10);
    for (let n = 0; n < t.length; n++) {
        let r = t[n].getValue(e.id);
        if (r != null) return typeof r == `string` ? `asc` : `desc`;
    }
    return `desc`;
}
function mc(e) {
    let t = e.table._rowModelFns.sortFns;
    return ke(e.columnDef.sortFn)
        ? e.columnDef.sortFn
        : e.columnDef.sortFn === `auto`
          ? fc(e)
          : (t?.[e.columnDef.sortFn] ?? Zs);
}
function hc(e, t, n) {
    let r = _c(e, n && yc(e)),
        i = t !== void 0;
    lc(e.table, (a) => {
        let o = a.findIndex((t) => t.id === e.id),
            s = o === -1 ? void 0 : a[o],
            c = [],
            l,
            u = i ? t : r === `desc`,
            d = !!(a.length && yc(e) && n);
        return (
            (l = d ? (s ? `toggle` : `add`) : s ? `toggle` : `replace`),
            l === `toggle` && (i || r || (l = `remove`)),
            l === `add`
                ? ((c = [...a, { id: e.id, desc: u }]),
                  c.splice(
                      0,
                      c.length -
                          (e.table.options.maxMultiSortColCount ?? 2 ** 53 - 1),
                  ))
                : (c =
                      l === `toggle`
                          ? d
                              ? a.map((t) =>
                                    t.id === e.id ? { ...t, desc: u } : t,
                                )
                              : [{ id: e.id, desc: u }]
                          : l === `remove`
                            ? d
                                ? a.filter((t) => t.id !== e.id)
                                : []
                            : [{ id: e.id, desc: u }]),
            c
        );
    });
}
function gc(e) {
    return (e.columnDef.sortDescFirst ??
        e.table.options.sortDescFirst ??
        pc(e) === `desc`)
        ? `desc`
        : `asc`;
}
function _c(e, t) {
    let n = gc(e),
        r = bc(e);
    return r
        ? r !== n &&
          (e.table.options.enableSortingRemoval ?? !0) &&
          (!t || (e.table.options.enableMultiRemove ?? !0))
            ? !1
            : r === `desc`
              ? `asc`
              : `desc`
        : n;
}
function vc(e) {
    return (
        (e.columnDef.enableSorting ?? !0) &&
        (e.table.options.enableSorting ?? !0) &&
        !!e.accessorFn
    );
}
function yc(e) {
    return (
        e.columnDef.enableMultiSort ??
        e.table.options.enableMultiSort ??
        !!e.accessorFn
    );
}
function bc(e) {
    let t = e.table.atoms.sorting?.get()?.find((t) => t.id === e.id);
    return t ? (t.desc ? `desc` : `asc`) : !1;
}
function xc(e) {
    return e.table.atoms.sorting?.get()?.findIndex((t) => t.id === e.id) ?? -1;
}
function Sc(e) {
    lc(e.table, (t) => (t.length ? t.filter((t) => t.id !== e.id) : []));
}
function Cc(e) {
    let t = vc(e);
    return (n) => {
        t && hc(e, void 0, yc(e) ? e.table.options.isMultiSortEvent?.(n) : !1);
    };
}
var wc = {
    cellSelectionFeature: cr,
    cellSpanningFeature: xr,
    columnFacetingFeature: kr,
    columnFilteringFeature: ii,
    columnGroupingFeature: Ei,
    columnOrderingFeature: Di,
    columnPinningFeature: aa,
    columnResizingFeature: Pa,
    columnSizingFeature: Fa,
    columnVisibilityFeature: Xa,
    globalFilteringFeature: po,
    rowAggregationFeature: Kr,
    rowExpandingFeature: jo,
    rowPaginationFeature: Qo,
    rowPinningFeature: ds,
    rowSelectionFeature: Us,
    rowSortingFeature: {
        getInitialState(e) {
            return { sorting: cc(), ...e };
        },
        getDefaultColumnDef() {
            return { sortFn: `auto`, sortUndefined: 1 };
        },
        getDefaultTableOptions(e) {
            return {
                autoResetSorting: !1,
                onSortingChange: z(`sorting`, e),
                isMultiSortEvent: (e) => e.shiftKey,
            };
        },
        assignColumnPrototype(e, t) {
            H(`rowSortingFeature`, e, t, {
                column_getAutoSortFn: { fn: (e) => fc(e) },
                column_getAutoSortDir: { fn: (e) => pc(e) },
                column_getSortFn: { fn: (e) => mc(e) },
                column_toggleSorting: { fn: (e, t, n) => hc(e, t, n) },
                column_getFirstSortDir: { fn: (e) => gc(e) },
                column_getNextSortingOrder: { fn: (e, t) => _c(e, t) },
                column_getCanSort: { fn: (e) => vc(e) },
                column_getCanMultiSort: { fn: (e) => yc(e) },
                column_getIsSorted: { fn: (e) => bc(e) },
                column_getSortIndex: { fn: (e) => xc(e) },
                column_clearSorting: { fn: (e) => Sc(e) },
                column_getToggleSortingHandler: { fn: (e) => Cc(e) },
            });
        },
        constructTableAPIs(e) {
            V(`rowSortingFeature`, e, {
                table_autoResetSorting: { fn: () => dc(e) },
                table_setSorting: { fn: (t) => lc(e, t) },
                table_resetSorting: { fn: (t) => uc(e, t) },
            });
        },
    },
};
function Tc(e, t, n) {
    return n.options.filterFromLeafRows ? Ec(e, t, n) : Dc(e, t, n);
}
function Ec(e, t, n) {
    let r = [],
        i = L(),
        a = n.options.maxLeafRowFilterDepth ?? 100,
        o = (e, r = 0) => {
            let i = [];
            for (let s of e) {
                let e = kt(
                    n,
                    s.id,
                    s.original,
                    s.index,
                    s.depth,
                    void 0,
                    s.parentId,
                );
                ((e.columnFilters = s.columnFilters),
                    (e.columnFiltersMeta = s.columnFiltersMeta),
                    s.subRows.length && r < a
                        ? ((e.subRows = o(s.subRows, r + 1)),
                          (e.subRows.length || t(e)) && i.push(e))
                        : t(e) && ((e.subRows = s.subRows), i.push(e)));
            }
            return i;
        },
        s = o(e);
    return (Oc(s, r, i), { rows: s, flatRows: r, rowsById: i });
}
function Dc(e, t, n) {
    let r = [],
        i = L(),
        a = n.options.maxLeafRowFilterDepth ?? 100,
        o = (e, s = 0) => {
            let c = [];
            for (let l of e)
                if (t(l)) {
                    if (l.subRows.length && s < a) {
                        let e = kt(
                                n,
                                l.id,
                                l.original,
                                l.index,
                                l.depth,
                                void 0,
                                l.parentId,
                            ),
                            t = l;
                        ((e.columnFilters = t.columnFilters),
                            (e.columnFiltersMeta = t.columnFiltersMeta),
                            c.push(e),
                            r.push(e),
                            (i[e.id] = e),
                            (e.subRows = o(l.subRows, s + 1)));
                    } else
                        (c.push(l),
                            r.push(l),
                            (i[l.id] = l),
                            l.subRows.length && s >= a && Oc(l.subRows, r, i));
                }
            return c;
        };
    return { rows: o(e), flatRows: r, rowsById: i };
}
function Oc(e, t, n) {
    for (let r of e)
        (t.push(r), (n[r.id] = r), r.subRows.length && Oc(r.subRows, t, n));
}
function kc() {
    return (e) => {
        let t = e;
        return Ne({
            feature: `columnFilteringFeature`,
            table: t,
            fnName: `table.getFilteredRowModel`,
            memoDeps: () => [
                t.getPreFilteredRowModel(),
                t.atoms.columnFilters?.get(),
                t.atoms.globalFilter?.get(),
            ],
            fn: () => Ac(t),
            onAfterUpdate: Me(() => Ze(t)),
        });
    };
}
function Ac(e) {
    let t = e.getPreFilteredRowModel(),
        n = e.atoms.columnFilters?.get(),
        r = e.atoms.globalFilter?.get(),
        i = r != null && r !== ``;
    if (!t.rows.length || (!n?.length && !i)) {
        let e = t.flatRows;
        for (let t = 0; t < e.length; t++) {
            let n = e[t];
            ((n.columnFilters = L()), (n.columnFiltersMeta = L()));
        }
        return t;
    }
    let a = [],
        o = [];
    n?.forEach((t) => {
        let n = lt(e, t.id);
        if (!n) return;
        let r = Yr(n);
        r &&
            a.push({
                id: t.id,
                filterFn: r,
                resolvedValue: r.resolveFilterValue?.(t.value) ?? t.value,
            });
    });
    let s = n?.map((e) => e.id) ?? [];
    if (i) {
        let t = Ke(e),
            n = t ? e.getAllLeafColumns().filter(qe) : [];
        t &&
            n.length &&
            (s.push(`__global__`),
            n.forEach((e) => {
                o.push({
                    id: e.id,
                    filterFn: t,
                    resolvedValue: t.resolveFilterValue?.(r) ?? r,
                });
            }));
    }
    let c = t.flatRows;
    for (let e = 0; e < c.length; e++) {
        let t = c[e];
        if (((t.columnFilters = L()), (t.columnFiltersMeta = L()), a.length))
            for (let e = 0; e < a.length; e++) {
                let n = a[e],
                    r = n.id;
                t.columnFilters[r] = n.filterFn(t, r, n.resolvedValue, (e) => {
                    ((t.columnFiltersMeta ||= L()),
                        (t.columnFiltersMeta[r] = e));
                });
            }
        if (o.length) {
            for (let e = 0; e < o.length; e++) {
                let n = o[e],
                    r = n.id;
                if (
                    n.filterFn(t, r, n.resolvedValue, (e) => {
                        ((t.columnFiltersMeta ||= L()),
                            (t.columnFiltersMeta[r] = e));
                    })
                ) {
                    t.columnFilters.__global__ = !0;
                    break;
                }
            }
            t.columnFilters.__global__ !== !0 &&
                (t.columnFilters.__global__ = !1);
        }
    }
    return Tc(
        t.rows,
        (e) => {
            for (let t = 0; t < s.length; t++)
                if (e.columnFilters[s[t]] === !1) return !1;
            return !0;
        },
        e,
    );
}
function jc() {
    return (e) => {
        let t = e;
        return Ne({
            feature: `rowPaginationFeature`,
            table: t,
            fnName: `table.getPaginatedRowModel`,
            memoDeps: () => [
                t.getPrePaginatedRowModel(),
                t.atoms.pagination?.get(),
                t.options.paginateExpandedRows
                    ? void 0
                    : t.atoms.expanded?.get(),
            ],
            fn: () => Mc(t),
        });
    };
}
function Mc(e) {
    let t = e.getPrePaginatedRowModel(),
        n = e.atoms.pagination?.get();
    if (!t.rows.length) return t;
    let { pageSize: r, pageIndex: i } = n ?? Po(),
        { rows: a, flatRows: o, rowsById: s } = t,
        c = a;
    if (r !== 1 / 0 || i !== 0) {
        let e = r * i,
            t = e + r;
        c = a.slice(e, t);
    }
    let l;
    ((l = e.options.paginateExpandedRows
        ? { rows: c, flatRows: o, rowsById: s }
        : Je(e, { rows: c, flatRows: o, rowsById: s })),
        (l.flatRows = []));
    let u = new Set(),
        d = (e) => {
            u.has(e.id) ||
                (u.add(e.id),
                l.flatRows.push(e),
                e.subRows.length && e.subRows.forEach(d));
        };
    return (l.rows.forEach(d), l);
}
function Nc() {
    return (e) => {
        let t = e;
        return Ne({
            feature: `rowSortingFeature`,
            table: t,
            fnName: `table.getSortedRowModel`,
            memoDeps: () => [t.atoms.sorting?.get(), t.getPreSortedRowModel()],
            fn: () => Pc(t),
            onAfterUpdate: Me(() => Ze(t)),
        });
    };
}
function Pc(e) {
    let t = e.getPreSortedRowModel(),
        n = e.atoms.sorting?.get();
    if (!t.rows.length || !n?.length) return t;
    let r = [],
        i = n.filter((t) => {
            let n = e.getColumn(t.id);
            return n ? vc(n) : !1;
        });
    if (!i.length) return t;
    let a = [];
    for (let t = 0; t < i.length; t++) {
        let n = i[t],
            r = e.getColumn(n.id);
        r &&
            a.push({
                id: n.id,
                desc: n.desc,
                sortUndefined: r.columnDef.sortUndefined,
                invertSorting: r.columnDef.invertSorting,
                sortFn: mc(r),
            });
    }
    let o = (e, t) => {
            for (let n = 0; n < a.length; n++) {
                let r = a[n],
                    i = r.sortUndefined,
                    o = r.desc,
                    s = 0;
                if (i) {
                    let n = e.getValue(r.id),
                        a = t.getValue(r.id),
                        o = n === void 0,
                        c = a === void 0;
                    if (o && c) continue;
                    if (o || c) {
                        if (i === `first`) return o ? -1 : 1;
                        if (i === `last`) return o ? 1 : -1;
                        s = o ? i : -i;
                    }
                }
                if ((s === 0 && (s = r.sortFn(e, t, r.id)), s !== 0))
                    return (o && (s *= -1), r.invertSorting && (s *= -1), s);
            }
            return e.index - t.index;
        },
        s = (e) => {
            let t = e.slice();
            t.sort(o);
            let n = !1;
            for (let i = 0; i < t.length; i++) {
                let a = t[i];
                a !== e[i] && (n = !0);
                let o = r.length;
                if ((r.push(a), a.subRows.length)) {
                    let e = s(a.subRows);
                    if (e.changed) {
                        let s = Object.create(Object.getPrototypeOf(a));
                        (Ce(s, a),
                            (s.subRows = e.rows),
                            (t[i] = s),
                            (r[o] = s),
                            (n = !0));
                    }
                }
            }
            return { rows: t, changed: n };
        };
    return { rows: s(t.rows).rows, flatRows: r, rowsById: t.rowsById };
}
var Fc = typeof window > `u` ? S.useEffect : S.useLayoutEffect;
function Ic(e, t) {
    let [{ table: n, rootSource: r }] = (0, S.useState)(() => {
            let t = _n({
                ...e,
                features: { coreReactivityFeature: xe(), ...e.features },
            });
            return (
                (t.Subscribe = (e) =>
                    _e({ ...e, source: e.source ?? t.store })),
                (t.FlexRender = D),
                { table: t, rootSource: be(t.store, F) }
            );
        }),
        i = n;
    pn(i, (t) => ({ ...t, ...e }), { syncExternalState: !1 });
    let a = i.options.state,
        o = r.get(),
        s = ge(r, t, { compare: F });
    return (
        Fc(() => {
            (r.markCommitted(o), un(i, a ?? null, F));
        }),
        (0, S.useMemo)(() => ({ ...n, options: e, state: s }), [n, e, s])
    );
}
var Q = t(),
    $ = r();
function Lc(e) {
    let t = (0, Q.c)(38),
        { column: n, title: r, className: i } = e;
    if (!n.getCanSort()) {
        let e;
        t[0] === i ? (e = t[1]) : ((e = _(i)), (t[0] = i), (t[1] = e));
        let n;
        return (
            t[2] !== e || t[3] !== r
                ? ((n = (0, $.jsx)(`div`, { className: e, children: r })),
                  (t[2] = e),
                  (t[3] = r),
                  (t[4] = n))
                : (n = t[4]),
            n
        );
    }
    let a;
    t[5] === n ? (a = t[6]) : ((a = n.getIsSorted()), (t[5] = n), (t[6] = a));
    let c = a,
        f;
    t[7] === i
        ? (f = t[8])
        : ((f = _(`flex items-center gap-2`, i)), (t[7] = i), (t[8] = f));
    let p;
    t[9] === r
        ? (p = t[10])
        : ((p = (0, $.jsx)(`span`, { children: r })), (t[9] = r), (t[10] = p));
    let v;
    t[11] === c
        ? (v = t[12])
        : ((v =
              c === `desc`
                  ? (0, $.jsx)(ee, { className: `ml-1.5 size-3.5` })
                  : c === `asc`
                    ? (0, $.jsx)(x, { className: `ml-1.5 size-3.5` })
                    : (0, $.jsx)(l, {
                          className: `ml-1.5 size-3.5 text-muted-foreground`,
                      })),
          (t[11] = c),
          (t[12] = v));
    let y;
    t[13] !== p || t[14] !== v
        ? ((y = (0, $.jsx)(o, {
              asChild: !0,
              children: (0, $.jsxs)(g, {
                  variant: `ghost`,
                  size: `sm`,
                  className: `-ml-3 h-8 data-[state=open]:bg-accent`,
                  children: [p, v],
              }),
          })),
          (t[13] = p),
          (t[14] = v),
          (t[15] = y))
        : (y = t[15]);
    let b;
    t[16] === n
        ? (b = t[17])
        : ((b = () => n.toggleSorting(!1)), (t[16] = n), (t[17] = b));
    let te;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((te = (0, $.jsx)(x, {
              className: `mr-2 size-3.5 text-muted-foreground`,
          })),
          (t[18] = te))
        : (te = t[18]);
    let S;
    t[19] === b
        ? (S = t[20])
        : ((S = (0, $.jsxs)(d, { onClick: b, children: [te, `Asc`] })),
          (t[19] = b),
          (t[20] = S));
    let C;
    t[21] === n
        ? (C = t[22])
        : ((C = () => n.toggleSorting(!0)), (t[21] = n), (t[22] = C));
    let w;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, $.jsx)(ee, {
              className: `mr-2 size-3.5 text-muted-foreground`,
          })),
          (t[23] = w))
        : (w = t[23]);
    let T;
    t[24] === C
        ? (T = t[25])
        : ((T = (0, $.jsxs)(d, { onClick: C, children: [w, `Desc`] })),
          (t[24] = C),
          (t[25] = T));
    let E;
    t[26] === n
        ? (E = t[27])
        : ((E =
              n.getCanHide() &&
              (0, $.jsxs)($.Fragment, {
                  children: [
                      (0, $.jsx)(s, {}),
                      (0, $.jsxs)(d, {
                          onClick: () => n.toggleVisibility(!1),
                          children: [
                              (0, $.jsx)(h, {
                                  className: `mr-2 size-3.5 text-muted-foreground`,
                              }),
                              `Hide`,
                          ],
                      }),
                  ],
              })),
          (t[26] = n),
          (t[27] = E));
    let D;
    t[28] !== T || t[29] !== E || t[30] !== S
        ? ((D = (0, $.jsxs)(m, { align: `start`, children: [S, T, E] })),
          (t[28] = T),
          (t[29] = E),
          (t[30] = S),
          (t[31] = D))
        : (D = t[31]);
    let O;
    t[32] !== D || t[33] !== y
        ? ((O = (0, $.jsxs)(u, { children: [y, D] })),
          (t[32] = D),
          (t[33] = y),
          (t[34] = O))
        : (O = t[34]);
    let ne;
    return (
        t[35] !== O || t[36] !== f
            ? ((ne = (0, $.jsx)(`div`, { className: f, children: O })),
              (t[35] = O),
              (t[36] = f),
              (t[37] = ne))
            : (ne = t[37]),
        ne
    );
}
function Rc(e) {
    let t = (0, Q.c)(24),
        { table: n } = e,
        r,
        i,
        a,
        c,
        l,
        d,
        f,
        h,
        _;
    if (t[0] !== n) {
        _ = Symbol.for(`react.early_return_sentinel`);
        bb0: {
            let e = n.getAllColumns().filter(Bc);
            if (e.length === 0) {
                _ = null;
                break bb0;
            }
            ((i = u),
                t[10] === Symbol.for(`react.memo_cache_sentinel`)
                    ? ((h = (0, $.jsx)(o, {
                          asChild: !0,
                          children: (0, $.jsxs)(g, {
                              variant: `outline`,
                              size: `sm`,
                              className: `h-9 gap-1.5`,
                              children: [
                                  (0, $.jsx)(y, { className: `size-3.5` }),
                                  (0, $.jsx)(`span`, { children: `Columns` }),
                              ],
                          }),
                      })),
                      (t[10] = h))
                    : (h = t[10]),
                (r = m),
                (a = `end`),
                (c = `w-44`),
                t[11] === Symbol.for(`react.memo_cache_sentinel`)
                    ? ((l = (0, $.jsx)(p, { children: `Toggle columns` })),
                      (d = (0, $.jsx)(s, {})),
                      (t[11] = l),
                      (t[12] = d))
                    : ((l = t[11]), (d = t[12])),
                (f = e.map(zc)));
        }
        ((t[0] = n),
            (t[1] = r),
            (t[2] = i),
            (t[3] = a),
            (t[4] = c),
            (t[5] = l),
            (t[6] = d),
            (t[7] = f),
            (t[8] = h),
            (t[9] = _));
    } else
        ((r = t[1]),
            (i = t[2]),
            (a = t[3]),
            (c = t[4]),
            (l = t[5]),
            (d = t[6]),
            (f = t[7]),
            (h = t[8]),
            (_ = t[9]));
    if (_ !== Symbol.for(`react.early_return_sentinel`)) return _;
    let v;
    t[13] !== r ||
    t[14] !== a ||
    t[15] !== c ||
    t[16] !== l ||
    t[17] !== d ||
    t[18] !== f
        ? ((v = (0, $.jsxs)(r, {
              align: a,
              className: c,
              children: [l, d, f],
          })),
          (t[13] = r),
          (t[14] = a),
          (t[15] = c),
          (t[16] = l),
          (t[17] = d),
          (t[18] = f),
          (t[19] = v))
        : (v = t[19]);
    let b;
    return (
        t[20] !== i || t[21] !== h || t[22] !== v
            ? ((b = (0, $.jsxs)(i, { children: [h, v] })),
              (t[20] = i),
              (t[21] = h),
              (t[22] = v),
              (t[23] = b))
            : (b = t[23]),
        b
    );
}
function zc(e) {
    return (0, $.jsx)(
        f,
        {
            className: `capitalize`,
            checked: e.getIsVisible(),
            onCheckedChange: (t) => e.toggleVisibility(!!t),
            children: e.id.replace(/_/g, ` `),
        },
        e.id,
    );
}
function Bc(e) {
    return e.accessorFn !== void 0 && e.getCanHide();
}
function Vc(e) {
    let t = (0, Q.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = b(`w-full caption-bottom text-sm`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, $.jsx)(`div`, {
                  'data-slot': `table-container`,
                  className: `relative w-full overflow-x-auto`,
                  children: (0, $.jsx)(`table`, {
                      'data-slot': `table`,
                      className: i,
                      ...r,
                  }),
              })),
              (t[5] = r),
              (t[6] = i),
              (t[7] = a))
            : (a = t[7]),
        a
    );
}
function Hc(e) {
    let t = (0, Q.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = b(`[&_tr]:border-b`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, $.jsx)(`thead`, {
                  'data-slot': `table-header`,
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
function Uc(e) {
    let t = (0, Q.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = b(`[&_tr:last-child]:border-0`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, $.jsx)(`tbody`, {
                  'data-slot': `table-body`,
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
function Wc(e) {
    let t = (0, Q.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = b(
              `border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, $.jsx)(`tr`, {
                  'data-slot': `table-row`,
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
function Gc(e) {
    let t = (0, Q.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = b(
              `h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, $.jsx)(`th`, {
                  'data-slot': `table-head`,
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
function Kc(e) {
    let t = (0, Q.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = b(
              `p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, $.jsx)(`td`, {
                  'data-slot': `table-cell`,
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
var qc = hn({
    ...wc,
    sortedRowModel: Nc(),
    filteredRowModel: kc(),
    paginatedRowModel: jc(),
    sortFns: {
        alphanumeric: Ks,
        alphanumericCaseSensitive: qs,
        basic: Zs,
        datetime: Xs,
        text: Js,
        textCaseSensitive: Ys,
    },
    filterFns: {
        includesString: eo,
        includesStringSensitive: $a,
        equalsString: to,
        equalsStringSensitive: no,
        arrIncludes: io,
        arrIncludesAll: ao,
        arrIncludesSome: oo,
        equals: Za,
        weakEquals: Qa,
        inNumberRange: ro,
    },
});
function Jc(e) {
    let t = (0, Q.c)(62),
        {
            columns: n,
            data: r,
            paginated: i,
            searchKey: a,
            searchPlaceholder: o,
            toolbar: s,
            showColumnToggle: l,
            enableSorting: u,
            enablePagination: d,
            pageSize: f,
            emptyMessage: p,
            className: m,
        } = e,
        h = o === void 0 ? `Search...` : o,
        y = l !== void 0 && l,
        b = u === void 0 || u,
        ee = d === void 0 || d,
        x = f === void 0 ? 10 : f,
        C = p === void 0 ? `No results.` : p,
        w;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = []), (t[0] = w))
        : (w = t[0]);
    let [T, E] = (0, S.useState)(w),
        D;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = []), (t[1] = D))
        : (D = t[1]);
    let [O, ne] = (0, S.useState)(D),
        re;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((re = {}), (t[2] = re))
        : (re = t[2]);
    let [ie, ae] = (0, S.useState)(re),
        oe;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((oe = {}), (t[3] = oe))
        : (oe = t[3]);
    let [se, ce] = (0, S.useState)(oe),
        le;
    t[4] === x
        ? (le = t[5])
        : ((le = { pageIndex: 0, pageSize: x }), (t[4] = x), (t[5] = le));
    let [k, ue] = (0, S.useState)(le),
        A = !i && ee,
        j;
    t[6] !== k || t[7] !== A
        ? ((j = A ? { pagination: k } : {}), (t[6] = k), (t[7] = A), (t[8] = j))
        : (j = t[8]);
    let de;
    t[9] !== O || t[10] !== ie || t[11] !== se || t[12] !== T || t[13] !== j
        ? ((de = {
              sorting: T,
              columnFilters: O,
              columnVisibility: ie,
              rowSelection: se,
              ...j,
          }),
          (t[9] = O),
          (t[10] = ie),
          (t[11] = se),
          (t[12] = T),
          (t[13] = j),
          (t[14] = de))
        : (de = t[14]);
    let M;
    t[15] === A
        ? (M = t[16])
        : ((M = A ? { onPaginationChange: ue } : {}), (t[15] = A), (t[16] = M));
    let fe;
    t[17] !== n || t[18] !== r || t[19] !== b || t[20] !== de || t[21] !== M
        ? ((fe = {
              features: qc,
              data: r,
              columns: n,
              enableSorting: b,
              state: de,
              onSortingChange: E,
              onColumnFiltersChange: ne,
              onColumnVisibilityChange: ae,
              onRowSelectionChange: ce,
              ...M,
          }),
          (t[17] = n),
          (t[18] = r),
          (t[19] = b),
          (t[20] = de),
          (t[21] = M),
          (t[22] = fe))
        : (fe = t[22]);
    let N = Ic(fe),
        P,
        F;
    if (
        t[23] !== m ||
        t[24] !== a ||
        t[25] !== h ||
        t[26] !== y ||
        t[27] !== N ||
        t[28] !== s
    ) {
        let e = a ? N.getColumn(a) : void 0,
            n = !!(e || s || y);
        (t[31] === m
            ? (P = t[32])
            : ((P = _(`space-y-4`, m)), (t[31] = m), (t[32] = P)),
            (F =
                n &&
                (0, $.jsxs)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-3`,
                    children: [
                        (0, $.jsxs)(`div`, {
                            className: `flex flex-1 flex-wrap items-center gap-2`,
                            children: [
                                e &&
                                    (0, $.jsxs)(`div`, {
                                        className: `relative w-full max-w-xs`,
                                        children: [
                                            (0, $.jsx)(te, {
                                                className: `pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
                                            }),
                                            (0, $.jsx)(c, {
                                                value: e.getFilterValue() ?? ``,
                                                onChange: (t) =>
                                                    e.setFilterValue(
                                                        t.target.value,
                                                    ),
                                                placeholder: h,
                                                className: `h-9 pl-9`,
                                            }),
                                        ],
                                    }),
                                s,
                            ],
                        }),
                        y && (0, $.jsx)(Rc, { table: N }),
                    ],
                })),
            (t[23] = m),
            (t[24] = a),
            (t[25] = h),
            (t[26] = y),
            (t[27] = N),
            (t[28] = s),
            (t[29] = P),
            (t[30] = F));
    } else ((P = t[29]), (F = t[30]));
    let pe;
    if (t[33] !== N) {
        let e;
        (t[35] === N.FlexRender
            ? (e = t[36])
            : ((e = (e) =>
                  (0, $.jsx)(
                      Wc,
                      {
                          children: e.headers.map((e) =>
                              (0, $.jsx)(
                                  Gc,
                                  {
                                      children: e.isPlaceholder
                                          ? null
                                          : (0, $.jsx)(N.FlexRender, {
                                                header: e,
                                            }),
                                  },
                                  e.id,
                              ),
                          ),
                      },
                      e.id,
                  )),
              (t[35] = N.FlexRender),
              (t[36] = e)),
            (pe = N.getHeaderGroups().map(e)),
            (t[33] = N),
            (t[34] = pe));
    } else pe = t[34];
    let me;
    t[37] === pe
        ? (me = t[38])
        : ((me = (0, $.jsx)(Hc, { children: pe })), (t[37] = pe), (t[38] = me));
    let he;
    t[39] !== n || t[40] !== C || t[41] !== N
        ? ((he =
              N.getRowModel().rows.length > 0
                  ? N.getRowModel().rows.map((e) =>
                        (0, $.jsx)(
                            Wc,
                            {
                                'data-state': e.getIsSelected() && `selected`,
                                children: e.getVisibleCells().map((e) =>
                                    (0, $.jsx)(
                                        Kc,
                                        {
                                            children: (0, $.jsx)(N.FlexRender, {
                                                cell: e,
                                            }),
                                        },
                                        e.id,
                                    ),
                                ),
                            },
                            e.id,
                        ),
                    )
                  : (0, $.jsx)(Wc, {
                        children: (0, $.jsx)(Kc, {
                            colSpan: n.length,
                            className: `h-24 text-center text-muted-foreground`,
                            children: C,
                        }),
                    })),
          (t[39] = n),
          (t[40] = C),
          (t[41] = N),
          (t[42] = he))
        : (he = t[42]);
    let ge;
    t[43] === he
        ? (ge = t[44])
        : ((ge = (0, $.jsx)(Uc, { children: he })), (t[43] = he), (t[44] = ge));
    let _e;
    t[45] !== me || t[46] !== ge
        ? ((_e = (0, $.jsx)(`div`, {
              className: `overflow-hidden rounded-lg border border-border`,
              children: (0, $.jsxs)(Vc, { children: [me, ge] }),
          })),
          (t[45] = me),
          (t[46] = ge),
          (t[47] = _e))
        : (_e = t[47]);
    let ve;
    t[48] === i
        ? (ve = t[49])
        : ((ve = i && (0, $.jsx)(v, { paginated: i })),
          (t[48] = i),
          (t[49] = ve));
    let ye;
    t[50] !== r || t[51] !== x || t[52] !== k || t[53] !== N || t[54] !== A
        ? ((ye =
              A &&
              r.length > x &&
              (0, $.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-2 text-sm`,
                  children: [
                      (0, $.jsxs)(`p`, {
                          className: `text-muted-foreground`,
                          children: [
                              `Page `,
                              k.pageIndex + 1,
                              ` of`,
                              ` `,
                              N.getPageCount(),
                          ],
                      }),
                      (0, $.jsxs)(`div`, {
                          className: `flex items-center gap-2`,
                          children: [
                              (0, $.jsx)(g, {
                                  type: `button`,
                                  variant: `outline`,
                                  size: `sm`,
                                  onClick: () => N.previousPage(),
                                  disabled: !N.getCanPreviousPage(),
                                  children: `Previous`,
                              }),
                              (0, $.jsx)(g, {
                                  type: `button`,
                                  variant: `outline`,
                                  size: `sm`,
                                  onClick: () => N.nextPage(),
                                  disabled: !N.getCanNextPage(),
                                  children: `Next`,
                              }),
                          ],
                      }),
                  ],
              })),
          (t[50] = r),
          (t[51] = x),
          (t[52] = k),
          (t[53] = N),
          (t[54] = A),
          (t[55] = ye))
        : (ye = t[55]);
    let be;
    return (
        t[56] !== P ||
        t[57] !== F ||
        t[58] !== _e ||
        t[59] !== ve ||
        t[60] !== ye
            ? ((be = (0, $.jsxs)(`div`, {
                  className: P,
                  children: [F, _e, ve, ye],
              })),
              (t[56] = P),
              (t[57] = F),
              (t[58] = _e),
              (t[59] = ve),
              (t[60] = ye),
              (t[61] = be))
            : (be = t[61]),
        be
    );
}
export { Lc as n, Jc as t };
