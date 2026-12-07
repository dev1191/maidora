import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './clsx-DB0hHKMi.js';
import {
    $ as a,
    A as o,
    At as s,
    Bt as c,
    C as l,
    Ct as u,
    D as d,
    Dt as f,
    E as p,
    Et as m,
    F as h,
    Ft as g,
    G as _,
    H as v,
    I as y,
    It as b,
    J as x,
    K as S,
    L as C,
    Lt as w,
    M as T,
    Mt as E,
    N as D,
    Nt as O,
    O as k,
    Ot as A,
    P as j,
    Pt as M,
    R as N,
    S as ee,
    St as P,
    T as te,
    Tt as ne,
    U as re,
    V as ie,
    W as ae,
    X as oe,
    Y as se,
    Z as F,
    _ as ce,
    a as le,
    at as ue,
    b as de,
    bt as I,
    c as L,
    ct as fe,
    d as pe,
    dt as me,
    et as he,
    ft as R,
    g as ge,
    gt as _e,
    h as ve,
    ht as z,
    i as ye,
    it as be,
    j as xe,
    jt as Se,
    k as Ce,
    kt as we,
    l as Te,
    lt as Ee,
    m as De,
    mt as B,
    n as Oe,
    nt as ke,
    o as Ae,
    pt as V,
    q as je,
    r as Me,
    rt as Ne,
    s as H,
    st as Pe,
    t as Fe,
    tt as Ie,
    u as Le,
    v as Re,
    vt as ze,
    wt as Be,
    x as Ve,
    xt as He,
    yt as U,
    z as Ue,
    zt as We,
} from './chart-DTLe2TC4.js';
import { t as Ge } from './isPlainObject-BP2TYyZ5.js';
import {
    a as Ke,
    i as qe,
    n as Je,
    r as Ye,
    t as Xe,
} from './card-yu7HIpAT.js';
var W = e(n()),
    Ze = [`type`, `size`, `sizeType`];
function Qe() {
    return (
        (Qe = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Qe.apply(null, arguments)
    );
}
function $e(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        (t &&
            (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
    }
    return n;
}
function et(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? $e(Object(n), !0).forEach(function (t) {
                  tt(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : $e(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function tt(e, t, n) {
    return (
        (t = nt(t)) in e
            ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
              })
            : (e[t] = n),
        e
    );
}
function nt(e) {
    var t = rt(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function rt(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function it(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = at(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (r = 0; r < a.length; r++)
            ((n = a[r]),
                t.indexOf(n) === -1 &&
                    {}.propertyIsEnumerable.call(e, n) &&
                    (i[n] = e[n]));
    }
    return i;
}
function at(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var ot = {
        symbolCircle: we,
        symbolCross: s,
        symbolDiamond: Se,
        symbolSquare: E,
        symbolStar: O,
        symbolTriangle: M,
        symbolWye: g,
    },
    st = Math.PI / 180,
    ct = (e) => ot[`symbol${m(e)}`] || we,
    lt = (e, t, n) => {
        if (t === `area`) return e;
        switch (n) {
            case `cross`:
                return (5 * e * e) / 9;
            case `diamond`:
                return (0.5 * e * e) / Math.sqrt(3);
            case `square`:
                return e * e;
            case `star`:
                var r = 18 * st;
                return (
                    1.25 *
                    e *
                    e *
                    (Math.tan(r) - Math.tan(r * 2) * Math.tan(r) ** 2)
                );
            case `triangle`:
                return (Math.sqrt(3) * e * e) / 4;
            case `wye`:
                return ((21 - 10 * Math.sqrt(3)) * e * e) / 8;
            default:
                return (Math.PI * e * e) / 4;
        }
    },
    ut = (e, t) => {
        ot[`symbol${m(e)}`] = t;
    },
    dt = (e) => {
        var { type: t = `circle`, size: n = 64, sizeType: r = `area` } = e,
            a = et(et({}, it(e, Ze)), {}, { type: t, size: n, sizeType: r }),
            o = `circle`;
        typeof t == `string` && (o = t);
        var s = () => {
                var e = ct(o),
                    t = A()
                        .type(e)
                        .size(lt(n, r, o))();
                if (t !== null) return t;
            },
            { className: c, cx: l, cy: d } = a,
            f = w(a);
        return u(l) && u(d) && u(n)
            ? W.createElement(
                  `path`,
                  Qe({}, f, {
                      className: i(`recharts-symbols`, c),
                      transform: `translate(${l}, ${d})`,
                      d: s(),
                  }),
              )
            : null;
    };
dt.registerSymbol = ut;
var ft = (e) => null;
ft.displayName = `Cell`;
var pt, mt, ht, gt, _t;
function vt(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        (t &&
            (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
    }
    return n;
}
function yt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? vt(Object(n), !0).forEach(function (t) {
                  bt(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : vt(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function bt(e, t, n) {
    return (
        (t = xt(t)) in e
            ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
              })
            : (e[t] = n),
        e
    );
}
function xt(e) {
    var t = St(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function St(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function G() {
    return (
        (G = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        G.apply(null, arguments)
    );
}
function K(e, t) {
    return (
        (t ||= e.slice(0)),
        Object.freeze(
            Object.defineProperties(e, { raw: { value: Object.freeze(t) } }),
        )
    );
}
var Ct = (e, t, n, r, i) => {
        var a = n - r,
            o = f((pt ||= K([`M `, `,`, ``])), e, t);
        return (
            (o += f((mt ||= K([`L `, `,`, ``])), e + n, t)),
            (o += f((ht ||= K([`L `, `,`, ``])), e + n - a / 2, t + i)),
            (o += f((gt ||= K([`L `, `,`, ``])), e + n - a / 2 - r, t + i)),
            (o += f((_t ||= K([`L `, `,`, ` Z`])), e, t)),
            o
        );
    },
    wt = {
        x: 0,
        y: 0,
        upperWidth: 0,
        lowerWidth: 0,
        height: 0,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
    },
    Tt = (e) => {
        var t = _e(e, wt),
            {
                x: n,
                y: r,
                upperWidth: a,
                lowerWidth: o,
                height: s,
                className: c,
            } = t,
            {
                animationEasing: l,
                animationDuration: u,
                animationBegin: d,
                isUpdateAnimationActive: f,
            } = t,
            p = (0, W.useRef)(null),
            [m, h] = (0, W.useState)(-1),
            g = (0, W.useRef)(a),
            _ = (0, W.useRef)(o),
            v = (0, W.useRef)(s),
            y = (0, W.useRef)(n),
            b = (0, W.useRef)(r),
            C = S(e, `trapezoid-`);
        if (
            ((0, W.useEffect)(() => {
                if (p.current && p.current.getTotalLength)
                    try {
                        var e = p.current.getTotalLength();
                        e && h(e);
                    } catch {}
            }, []),
            n !== +n ||
                r !== +r ||
                a !== +a ||
                o !== +o ||
                s !== +s ||
                (a === 0 && o === 0) ||
                s === 0)
        )
            return null;
        var T = i(`recharts-trapezoid`, c);
        if (!f)
            return W.createElement(
                `g`,
                null,
                W.createElement(
                    `path`,
                    G({}, w(t), { className: T, d: Ct(n, r, a, o, s) }),
                ),
            );
        var E = g.current,
            D = _.current,
            O = v.current,
            k = y.current,
            A = b.current,
            j = `0px ${m === -1 ? 1 : m}px`,
            M = `${m}px ${m}px`,
            N = x([`strokeDasharray`], u, l);
        return W.createElement(
            je,
            {
                animationId: C,
                key: C,
                canBegin: m > 0,
                duration: u,
                easing: l,
                isActive: f,
                begin: d,
            },
            (e) => {
                var i = I(E, a, e),
                    c = I(D, o, e),
                    l = I(O, s, e),
                    u = I(k, n, e),
                    d = I(A, r, e);
                p.current &&
                    ((g.current = i),
                    (_.current = c),
                    (v.current = l),
                    (y.current = u),
                    (b.current = d));
                var f =
                    e > 0
                        ? { transition: N, strokeDasharray: M }
                        : { strokeDasharray: j };
                return W.createElement(
                    `path`,
                    G({}, w(t), {
                        className: T,
                        d: Ct(u, d, i, c, l),
                        ref: p,
                        style: yt(yt({}, f), t.style),
                    }),
                );
            },
        );
    },
    Et = [`option`, `shapeType`, `activeClassName`, `inActiveClassName`];
function Dt(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Ot(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (r = 0; r < a.length; r++)
            ((n = a[r]),
                t.indexOf(n) === -1 &&
                    {}.propertyIsEnumerable.call(e, n) &&
                    (i[n] = e[n]));
    }
    return i;
}
function Ot(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function kt(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        (t &&
            (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
    }
    return n;
}
function q(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? kt(Object(n), !0).forEach(function (t) {
                  At(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : kt(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function At(e, t, n) {
    return (
        (t = jt(t)) in e
            ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
              })
            : (e[t] = n),
        e
    );
}
function jt(e) {
    var t = Mt(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Mt(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Nt(e, t) {
    return q(q({}, t), e);
}
function Pt(e, t) {
    return e === `symbols`;
}
function Ft(e) {
    var { shapeType: t, elementProps: n } = e;
    switch (t) {
        case `rectangle`:
            return W.createElement(_, n);
        case `trapezoid`:
            return W.createElement(Tt, n);
        case `sector`:
            return W.createElement(ae, n);
        case `symbols`:
            if (Pt(t, n)) return W.createElement(dt, n);
            break;
        case `curve`:
            return W.createElement(se, n);
        default:
            return null;
    }
}
function It(e) {
    return (0, W.isValidElement)(e) ? e.props : e;
}
function Lt(e) {
    var {
            option: t,
            shapeType: n,
            activeClassName: r = `recharts-active-shape`,
            inActiveClassName: i = `recharts-shape`,
        } = e,
        a = Dt(e, Et),
        o;
    if ((0, W.isValidElement)(t))
        o = (0, W.cloneElement)(t, q(q({}, a), It(t)));
    else if (typeof t == `function`) o = t(a, a.index);
    else if (Ge(t) && typeof t != `boolean`) {
        var s = Nt(t, a);
        o = W.createElement(Ft, { shapeType: n, elementProps: s });
    } else {
        var c = a;
        o = W.createElement(Ft, { shapeType: n, elementProps: c });
    }
    return a.isActive
        ? W.createElement(b, { className: r }, o)
        : W.createElement(b, { className: i }, o);
}
var Rt = (e, t, n) => {
        var r = B();
        return (i, a) => (o) => {
            (e?.(i, a, o),
                r(
                    Ce({
                        activeIndex: String(a),
                        activeDataKey: t,
                        activeCoordinate: i.tooltipPosition,
                        activeGraphicalItemId: n,
                    }),
                ));
        };
    },
    zt = (e) => {
        var t = B();
        return (n, r) => (i) => {
            (e?.(n, r, i), t(d()));
        };
    },
    Bt = (e, t, n) => {
        var r = B();
        return (i, a) => (o) => {
            (e?.(i, a, o),
                r(
                    k({
                        activeIndex: String(a),
                        activeDataKey: t,
                        activeCoordinate: i.tooltipPosition,
                        activeGraphicalItemId: n,
                    }),
                ));
        };
    },
    Vt = (e, t, n) => {
        var r = n ?? e;
        if (!P(r)) return U(r, t, 0);
    },
    Ht = (e, t, n) => {
        var r = {},
            i = e.filter(h),
            a = e.filter((e) => e.stackId == null),
            o = i.reduce((e, t) => {
                var n = e[t.stackId];
                return ((n ??= []), n.push(t), (e[t.stackId] = n), e);
            }, r),
            s = Object.entries(o).map((e) => {
                var [r, i] = e;
                return {
                    stackId: r,
                    dataKeys: i.map((e) => e.dataKey),
                    barSize: Vt(t, n, i[0]?.barSize),
                };
            }),
            c = a.map((e) => ({
                stackId: void 0,
                dataKeys: [e.dataKey].filter((e) => e != null),
                barSize: Vt(t, n, e.barSize),
            }));
        return [...s, ...c];
    };
function Ut(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        (t &&
            (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
    }
    return n;
}
function J(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Ut(Object(n), !0).forEach(function (t) {
                  Wt(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Ut(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Wt(e, t, n) {
    return (
        (t = Gt(t)) in e
            ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
              })
            : (e[t] = n),
        e
    );
}
function Gt(e) {
    var t = Kt(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Kt(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function qt(e, t, n, r, i) {
    var a = r.length;
    if (!(a < 1)) {
        var o = U(e, n, 0, !0),
            s,
            c = [];
        if (R(r[0]?.barSize)) {
            var l = !1,
                u = n / a,
                d = r.reduce((e, t) => e + (t.barSize || 0), 0);
            ((d += (a - 1) * o),
                d >= n && ((d -= (a - 1) * o), (o = 0)),
                d >= n && u > 0 && ((l = !0), (u *= 0.9), (d = a * u)));
            var f = { offset: (((n - d) / 2) | 0) - o, size: 0 };
            s = r.reduce((e, t) => {
                var n = {
                        stackId: t.stackId,
                        dataKeys: t.dataKeys,
                        position: {
                            offset: f.offset + f.size + o,
                            size: l ? u : (t.barSize ?? 0),
                        },
                    },
                    r = [...e, n];
                return ((f = n.position), r);
            }, c);
        } else {
            var p = U(t, n, 0, !0);
            n - 2 * p - (a - 1) * o <= 0 && (o = 0);
            var m = (n - 2 * p - (a - 1) * o) / a;
            m > 1 && (m >>= 0);
            var h = R(i) ? Math.min(m, i) : m;
            s = r.reduce(
                (e, t, n) => [
                    ...e,
                    {
                        stackId: t.stackId,
                        dataKeys: t.dataKeys,
                        position: {
                            offset: p + (m + o) * n + (m - h) / 2,
                            size: h,
                        },
                    },
                ],
                c,
            );
        }
        return s;
    }
}
var Jt = (e, t, n, r, i, a, o) => {
        var s = P(o) ? t : o,
            c = qt(n, r, i === a ? a : i, e, s);
        return (
            i !== a &&
                c != null &&
                (c = c.map((e) =>
                    J(
                        J({}, e),
                        {},
                        {
                            position: J(
                                J({}, e.position),
                                {},
                                { offset: e.position.offset - i / 2 },
                            ),
                        },
                    ),
                )),
            c
        );
    },
    Yt = (e, t) => {
        var n = y(t);
        if (e && n != null && t != null) {
            var { stackId: r } = t;
            if (r != null) {
                var i = e[r];
                if (i) {
                    var { stackedData: a } = i;
                    if (a) return a.find((e) => e.key === n);
                }
            }
        }
    },
    Xt = (e, t) => {
        if (e != null && t != null) {
            var n = e.find(
                (e) =>
                    e.stackId === t.stackId &&
                    t.dataKey != null &&
                    e.dataKeys.includes(t.dataKey),
            );
            if (n != null) return n.position;
        }
    };
function Zt(e, t) {
    return e &&
        typeof e == `object` &&
        `zIndex` in e &&
        typeof e.zIndex == `number` &&
        R(e.zIndex)
        ? e.zIndex
        : t;
}
var Qt = [`children`];
function $t(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = en(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (r = 0; r < a.length; r++)
            ((n = a[r]),
                t.indexOf(n) === -1 &&
                    {}.propertyIsEnumerable.call(e, n) &&
                    (i[n] = e[n]));
    }
    return i;
}
function en(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var tn = (0, W.createContext)({
    data: [],
    xAxisId: `xAxis-0`,
    yAxisId: `yAxis-0`,
    dataPointFormatter: () => ({ x: 0, y: 0, value: 0 }),
    errorBarOffset: 0,
});
function nn(e) {
    var { children: t } = e,
        n = $t(e, Qt);
    return W.createElement(tn.Provider, { value: n }, t);
}
var rn = `Invariant failed`;
function an(e, t) {
    if (!e) throw Error(rn);
}
function on() {
    return (
        (on = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        on.apply(null, arguments)
    );
}
function sn(e) {
    return W.createElement(
        Lt,
        on(
            {
                shapeType: `rectangle`,
                activeClassName: `recharts-active-bar`,
                inActiveClassName: `recharts-inactive-bar`,
            },
            e,
        ),
    );
}
var cn = function (e) {
        var t =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        return (n, r) => {
            if (u(e)) return e;
            var i = u(n) || P(n);
            return i
                ? e(n, r)
                : (!i &&
                      an(
                          !1,
                          `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`,
                      ),
                  t);
        };
    },
    ln = (e, t, n) => n,
    Y = V([j, (e, t) => t], (e, t) =>
        e.filter((e) => e.type === `bar`).find((e) => e.id === t),
    ),
    un = V([Y], (e) => e?.maxBarSize),
    dn = (e, t, n, r) => r,
    fn = V([F, j, H, L, ln], (e, t, n, r, i) =>
        t
            .filter((t) =>
                e === `horizontal` ? t.xAxisId === n : t.yAxisId === r,
            )
            .filter((e) => e.isPanorama === i)
            .filter((e) => e.hide === !1)
            .filter((e) => e.type === `bar`),
    ),
    pn = (e, t, n) => {
        var r = F(e),
            i = H(e, t),
            a = L(e, t);
        if (i != null && a != null)
            return r === `horizontal`
                ? T(e, `yAxis`, a, n)
                : T(e, `xAxis`, i, n);
    },
    mn = V(
        [
            fn,
            ie,
            (e, t) => {
                var n = F(e),
                    r = H(e, t),
                    i = L(e, t);
                if (r != null && i != null)
                    return n === `horizontal`
                        ? xe(e, `xAxis`, r)
                        : xe(e, `yAxis`, i);
            },
        ],
        Ht,
    ),
    hn = (e, t, n) => {
        var r = Y(e, t);
        if (r == null) return 0;
        var i = H(e, t),
            a = L(e, t);
        if (i == null || a == null) return 0;
        var s = F(e),
            c = v(e),
            { maxBarSize: l } = r,
            u = P(l) ? c : l,
            d,
            f;
        return (
            s === `horizontal`
                ? ((d = o(e, `xAxis`, i, n)), (f = D(e, `xAxis`, i, n)))
                : ((d = o(e, `yAxis`, a, n)), (f = D(e, `yAxis`, a, n))),
            Ne(d, f, !0) ?? u ?? 0
        );
    },
    gn = (e, t, n) => {
        var r = F(e),
            i = H(e, t),
            a = L(e, t);
        if (i != null && a != null) {
            var s, c;
            return (
                r === `horizontal`
                    ? ((s = o(e, `xAxis`, i, n)), (c = D(e, `xAxis`, i, n)))
                    : ((s = o(e, `yAxis`, a, n)), (c = D(e, `yAxis`, a, n))),
                Ne(s, c)
            );
        }
    },
    _n = V([mn, v, Ue, N, hn, gn, un], Jt),
    vn = (e, t, n) => {
        var r = H(e, t);
        if (r != null) return o(e, `xAxis`, r, n);
    },
    yn = (e, t, n) => {
        var r = L(e, t);
        if (r != null) return o(e, `yAxis`, r, n);
    },
    bn = (e, t, n) => {
        var r = H(e, t);
        if (r != null) return D(e, `xAxis`, r, n);
    },
    xn = (e, t, n) => {
        var r = L(e, t);
        if (r != null) return D(e, `yAxis`, r, n);
    },
    Sn = V([_n, Y], Xt),
    Cn = V([pn, Y], Yt),
    wn = V(
        [ke, Ie, vn, yn, bn, xn, Sn, F, re, gn, Cn, Y, dn],
        (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
            var { chartData: p, dataStartIndex: m, dataEndIndex: h } = c;
            if (
                !(
                    d == null ||
                    o == null ||
                    t == null ||
                    (s !== `horizontal` && s !== `vertical`) ||
                    n == null ||
                    r == null ||
                    i == null ||
                    a == null ||
                    l == null
                )
            ) {
                var { data: g } = d,
                    _ = g != null && g.length > 0 ? g : p?.slice(m, h + 1);
                if (_ != null)
                    return rr({
                        layout: s,
                        barSettings: d,
                        pos: o,
                        parentViewBox: t,
                        bandSize: l,
                        xAxis: n,
                        yAxis: r,
                        xAxisTicks: i,
                        yAxisTicks: a,
                        stackedData: u,
                        displayedData: _,
                        offset: e,
                        cells: f,
                        dataStartIndex: m,
                    });
            }
        },
    ),
    Tn = [`index`];
function En() {
    return (
        (En = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        En.apply(null, arguments)
    );
}
function Dn(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = On(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (r = 0; r < a.length; r++)
            ((n = a[r]),
                t.indexOf(n) === -1 &&
                    {}.propertyIsEnumerable.call(e, n) &&
                    (i[n] = e[n]));
    }
    return i;
}
function On(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var kn = (0, W.createContext)(void 0),
    An = (e) => {
        var t = (0, W.useContext)(kn);
        if (t != null) return t.stackId;
        if (e != null) return Pe(e);
    },
    jn = (e, t) => `recharts-bar-stack-clip-path-${e}-${t}`,
    Mn = (e) => {
        var t = (0, W.useContext)(kn);
        if (t != null) {
            var { stackId: n } = t;
            return `url(#${jn(n, e)})`;
        }
    },
    Nn = (e) => {
        var { index: t } = e,
            n = Dn(e, Tn),
            r = Mn(t);
        return W.createElement(
            b,
            En({ className: `recharts-bar-stack-layer`, clipPath: r }, n),
        );
    },
    Pn = [`onMouseEnter`, `onMouseLeave`, `onClick`],
    Fn = [`value`, `background`, `tooltipPosition`],
    In = [`id`],
    Ln = [`onMouseEnter`, `onClick`, `onMouseLeave`];
function X() {
    return (
        (X = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        X.apply(null, arguments)
    );
}
function Rn(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        (t &&
            (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, r));
    }
    return n;
}
function Z(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Rn(Object(n), !0).forEach(function (t) {
                  zn(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Rn(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function zn(e, t, n) {
    return (
        (t = Bn(t)) in e
            ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
              })
            : (e[t] = n),
        e
    );
}
function Bn(e) {
    var t = Vn(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Vn(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Q(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Hn(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (r = 0; r < a.length; r++)
            ((n = a[r]),
                t.indexOf(n) === -1 &&
                    {}.propertyIsEnumerable.call(e, n) &&
                    (i[n] = e[n]));
    }
    return i;
}
function Hn(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var Un = (e) => {
        var { dataKey: t, name: n, fill: r, legendType: i, hide: a } = e;
        return [
            {
                inactive: a,
                dataKey: t,
                type: i,
                color: r,
                value: fe(n, t),
                payload: e,
            },
        ];
    },
    Wn = W.memo((e) => {
        var {
                dataKey: t,
                stroke: n,
                strokeWidth: r,
                fill: i,
                name: a,
                hide: o,
                unit: s,
                tooltipType: c,
                id: l,
            } = e,
            u = {
                dataDefinedOnItem: void 0,
                getPosition: ne,
                settings: {
                    stroke: n,
                    strokeWidth: r,
                    fill: i,
                    dataKey: t,
                    nameKey: void 0,
                    name: fe(a, t),
                    hide: o,
                    type: c,
                    color: i,
                    unit: s,
                    graphicalItemId: l,
                },
            };
        return W.createElement(ce, { tooltipEntrySettings: u });
    });
function Gn(e) {
    var t = z(p),
        { data: n, dataKey: r, background: i, allOtherBarProps: a } = e,
        { onMouseEnter: o, onMouseLeave: s, onClick: u } = a,
        d = Q(a, Pn),
        f = Rt(o, r, a.id),
        m = zt(s),
        h = Bt(u, r, a.id);
    if (!i || n == null) return null;
    var g = c(i);
    return W.createElement(
        l,
        { zIndex: Zt(i, C.barBackground) },
        n.map((e, n) => {
            var { value: a, background: o, tooltipPosition: s } = e,
                c = Q(e, Fn);
            if (!o) return null;
            var l = f(e, n),
                u = m(e, n),
                p = h(e, n),
                _ = Z(
                    Z(
                        Z(
                            Z(
                                Z({ option: i, isActive: String(n) === t }, c),
                                {},
                                { fill: `#eee` },
                                o,
                            ),
                            g,
                        ),
                        ze(d, e, n),
                    ),
                    {},
                    {
                        onMouseEnter: l,
                        onMouseLeave: u,
                        onClick: p,
                        dataKey: r,
                        index: n,
                        className: `recharts-bar-background-rectangle`,
                    },
                );
            return W.createElement(sn, X({ key: `background-bar-${n}` }, _));
        }),
    );
}
function Kn(e) {
    var { showLabels: t, children: n, rects: r } = e,
        i = r?.map((e) => {
            var t = {
                x: e.x,
                y: e.y,
                width: e.width,
                lowerWidth: e.width,
                upperWidth: e.width,
                height: e.height,
            };
            return Z(
                Z({}, t),
                {},
                {
                    value: e.value,
                    payload: e.payload,
                    parentViewBox: e.parentViewBox,
                    viewBox: t,
                    fill: e.fill,
                },
            );
        });
    return W.createElement(de, { value: t ? i : void 0 }, n);
}
function qn(e) {
    var {
            shape: t,
            activeBar: n,
            baseProps: r,
            entry: i,
            index: a,
            dataKey: o,
        } = e,
        s = z(p),
        c = z(te),
        u = n && String(i.originalDataIndex) === s && (c == null || o === c),
        [d, f] = (0, W.useState)(!1),
        [m, h] = (0, W.useState)(!1);
    (0, W.useEffect)(() => {
        var e;
        return (
            u
                ? (f(!0),
                  (e = requestAnimationFrame(() => {
                      h(!0);
                  })))
                : h(!1),
            () => {
                cancelAnimationFrame(e);
            }
        );
    }, [u]);
    var g = (0, W.useCallback)(() => {
            u || f(!1);
        }, [u]),
        _ = u && m,
        v = u || d,
        y = u ? (n === !0 ? t : n) : t,
        b = W.createElement(
            sn,
            X({}, r, { name: String(r.name) }, i, {
                isActive: _,
                option: y,
                index: a,
                dataKey: o,
                onTransitionEnd: g,
            }),
        );
    return v
        ? W.createElement(
              l,
              { zIndex: C.activeBar },
              W.createElement(Nn, { index: i.originalDataIndex }, b),
          )
        : b;
}
function Jn(e) {
    var { shape: t, baseProps: n, entry: r, index: i, dataKey: a } = e;
    return W.createElement(
        sn,
        X({}, n, { name: String(n.name) }, r, {
            isActive: !1,
            option: t,
            index: i,
            dataKey: a,
        }),
    );
}
function Yn(e) {
    var { data: t, props: n } = e,
        r = We(n) ?? {},
        { id: i } = r,
        a = Q(r, In),
        { shape: o, dataKey: s, activeBar: c } = n,
        { onMouseEnter: l, onClick: u, onMouseLeave: d } = n,
        f = Q(n, Ln),
        p = Rt(l, s, i),
        m = zt(d),
        h = Bt(u, s, i);
    return t
        ? W.createElement(
              W.Fragment,
              null,
              t.map((e, t) =>
                  W.createElement(
                      Nn,
                      X(
                          {
                              index: e.originalDataIndex,
                              key: `rectangle-${e?.x}-${e?.y}-${e?.value}-${t}`,
                              className: `recharts-bar-rectangle`,
                          },
                          ze(f, e, t),
                          {
                              onMouseEnter: p(e, t),
                              onMouseLeave: m(e, t),
                              onClick: h(e, t),
                          },
                      ),
                      c
                          ? W.createElement(qn, {
                                shape: o,
                                activeBar: c,
                                baseProps: a,
                                entry: e,
                                index: t,
                                dataKey: s,
                            })
                          : W.createElement(Jn, {
                                shape: o,
                                baseProps: a,
                                entry: e,
                                index: t,
                                dataKey: s,
                            }),
                  ),
              ),
          )
        : null;
}
function Xn(e) {
    var { props: t, previousRectanglesRef: n } = e,
        {
            data: r,
            layout: i,
            isAnimationActive: a,
            animationBegin: o,
            animationDuration: s,
            animationEasing: c,
            onAnimationEnd: l,
            onAnimationStart: u,
        } = t,
        d = n.current,
        f = S(t, `recharts-bar-`),
        [p, m] = (0, W.useState)(!1),
        h = !p,
        g = (0, W.useCallback)(() => {
            (typeof l == `function` && l(), m(!1));
        }, [l]),
        _ = (0, W.useCallback)(() => {
            (typeof u == `function` && u(), m(!0));
        }, [u]);
    return W.createElement(
        Kn,
        { showLabels: h, rects: r },
        W.createElement(
            je,
            {
                animationId: f,
                begin: o,
                duration: s,
                isActive: a,
                easing: c,
                onAnimationEnd: g,
                onAnimationStart: _,
                key: f,
            },
            (e) => {
                var a =
                    e === 1
                        ? r
                        : r?.map((t, n) => {
                              var r = d && d[n];
                              if (r)
                                  return Z(
                                      Z({}, t),
                                      {},
                                      {
                                          x: I(r.x, t.x, e),
                                          y: I(r.y, t.y, e),
                                          width: I(r.width, t.width, e),
                                          height: I(r.height, t.height, e),
                                      },
                                  );
                              if (i === `horizontal`) {
                                  var a = I(0, t.height, e),
                                      o = I(t.stackedBarStart, t.y, e);
                                  return Z(Z({}, t), {}, { y: o, height: a });
                              }
                              var s = I(0, t.width, e),
                                  c = I(t.stackedBarStart, t.x, e);
                              return Z(Z({}, t), {}, { width: s, x: c });
                          });
                return (
                    e > 0 && (n.current = a ?? null),
                    a == null
                        ? null
                        : W.createElement(
                              b,
                              null,
                              W.createElement(Yn, { props: t, data: a }),
                          )
                );
            },
        ),
        W.createElement(Ve, { label: t.label }),
        t.children,
    );
}
function Zn(e) {
    var t = (0, W.useRef)(null);
    return W.createElement(Xn, { previousRectanglesRef: t, props: e });
}
var Qn = 0,
    $n = (e, t) => {
        var n = Array.isArray(e.value) ? e.value[1] : e.value;
        return { x: e.x, y: e.y, value: n, errorVal: Ee(e, t) };
    },
    er = class extends W.PureComponent {
        render() {
            var {
                hide: e,
                data: t,
                dataKey: n,
                className: r,
                xAxisId: a,
                yAxisId: o,
                needClip: s,
                background: c,
                id: l,
            } = this.props;
            if (e || t == null) return null;
            var u = i(`recharts-bar`, r),
                d = l;
            return W.createElement(
                b,
                { className: u, id: l },
                s &&
                    W.createElement(
                        `defs`,
                        null,
                        W.createElement(Te, {
                            clipPathId: d,
                            xAxisId: a,
                            yAxisId: o,
                        }),
                    ),
                W.createElement(
                    b,
                    {
                        className: `recharts-bar-rectangles`,
                        clipPath: s ? `url(#clipPath-${d})` : void 0,
                    },
                    W.createElement(Gn, {
                        data: t,
                        dataKey: n,
                        background: c,
                        allOtherBarProps: this.props,
                    }),
                    W.createElement(Zn, this.props),
                ),
            );
        }
    },
    tr = {
        activeBar: !1,
        animationBegin: 0,
        animationDuration: 400,
        animationEasing: `ease`,
        background: !1,
        hide: !1,
        isAnimationActive: `auto`,
        label: !1,
        legendType: `rect`,
        minPointSize: Qn,
        xAxisId: 0,
        yAxisId: 0,
        zIndex: C.bar,
    };
function nr(e) {
    var {
            xAxisId: t,
            yAxisId: n,
            hide: r,
            legendType: i,
            minPointSize: o,
            activeBar: s,
            animationBegin: c,
            animationDuration: l,
            animationEasing: u,
            isAnimationActive: d,
        } = e,
        { needClip: f } = Le(t, n),
        p = a(),
        m = he(),
        h = Re(e.children, ft),
        g = z((t) => wn(t, e.id, m, h));
    if (p !== `vertical` && p !== `horizontal`) return null;
    var _,
        v = g?.[0];
    return (
        (_ =
            v == null || v.height == null || v.width == null
                ? 0
                : p === `vertical`
                  ? v.height / 2
                  : v.width / 2),
        W.createElement(
            nn,
            {
                xAxisId: t,
                yAxisId: n,
                data: g,
                dataPointFormatter: $n,
                errorBarOffset: _,
            },
            W.createElement(
                er,
                X({}, e, {
                    layout: p,
                    needClip: f,
                    data: g,
                    xAxisId: t,
                    yAxisId: n,
                    hide: r,
                    legendType: i,
                    minPointSize: o,
                    activeBar: s,
                    animationBegin: c,
                    animationDuration: l,
                    animationEasing: u,
                    isAnimationActive: d,
                }),
            ),
        )
    );
}
function rr(e) {
    var {
            layout: t,
            barSettings: { dataKey: n, minPointSize: r, hasCustomShape: i },
            pos: a,
            bandSize: o,
            xAxis: s,
            yAxis: c,
            xAxisTicks: l,
            yAxisTicks: u,
            stackedData: d,
            displayedData: f,
            offset: p,
            cells: m,
            parentViewBox: h,
            dataStartIndex: g,
        } = e,
        _ = t === `horizontal` ? c : s,
        v = d ? _.scale.domain() : null,
        y = be({ numericAxis: _ }),
        b = _.scale.map(y);
    return f
        .map((e, f) => {
            var _, x, S, C, w, T;
            if (d) {
                var E = d[f + g];
                if (E == null) return null;
                _ = me(E, v);
            } else ((_ = Ee(e, n)), Array.isArray(_) || (_ = [y, _]));
            var D = cn(r, Qn)(_[1], f);
            if (t === `horizontal`) {
                var O = c.scale.map(_[0]),
                    k = c.scale.map(_[1]);
                if (O == null || k == null) return null;
                ((x = ue({
                    axis: s,
                    ticks: l,
                    bandSize: o,
                    offset: a.offset,
                    entry: e,
                    index: f,
                })),
                    (S = k ?? O ?? void 0),
                    (C = a.size));
                var A = O - k;
                if (
                    ((w = He(A) ? 0 : A),
                    (T = { x, y: p.top, width: C, height: p.height }),
                    Math.abs(D) > 0 && Math.abs(w) < Math.abs(D))
                ) {
                    var j = Be(w || D) * (Math.abs(D) - Math.abs(w));
                    ((S -= j), (w += j));
                }
            } else {
                var M = s.scale.map(_[0]),
                    N = s.scale.map(_[1]);
                if (M == null || N == null) return null;
                if (
                    ((x = M),
                    (S = ue({
                        axis: c,
                        ticks: u,
                        bandSize: o,
                        offset: a.offset,
                        entry: e,
                        index: f,
                    })),
                    (C = N - M),
                    (w = a.size),
                    (T = { x: p.left, y: S, width: p.width, height: w }),
                    Math.abs(D) > 0 && Math.abs(C) < Math.abs(D))
                ) {
                    var ee = Be(C || D) * (Math.abs(D) - Math.abs(C));
                    C += ee;
                }
            }
            return x == null ||
                S == null ||
                C == null ||
                w == null ||
                (!i && (C === 0 || w === 0))
                ? null
                : Z(
                      Z({}, e),
                      {},
                      {
                          stackedBarStart: b,
                          x,
                          y: S,
                          width: C,
                          height: w,
                          value: d ? _ : _[1],
                          payload: e,
                          background: T,
                          tooltipPosition: { x: x + C / 2, y: S + w / 2 },
                          parentViewBox: h,
                          originalDataIndex: f,
                      },
                      m && m[f] && m[f].props,
                  );
        })
        .filter(Boolean);
}
function ir(e) {
    var t = _e(e, tr),
        n = An(t.stackId),
        r = he();
    return W.createElement(ve, { id: t.id, type: `bar` }, (e) =>
        W.createElement(
            W.Fragment,
            null,
            W.createElement(ge, { legendPayload: Un(t) }),
            W.createElement(Wn, {
                dataKey: t.dataKey,
                stroke: t.stroke,
                strokeWidth: t.strokeWidth,
                fill: t.fill,
                name: t.name,
                hide: t.hide,
                unit: t.unit,
                tooltipType: t.tooltipType,
                id: e,
            }),
            W.createElement(De, {
                type: `bar`,
                id: e,
                data: void 0,
                xAxisId: t.xAxisId,
                yAxisId: t.yAxisId,
                zAxisId: 0,
                dataKey: t.dataKey,
                stackId: n,
                hide: t.hide,
                barSize: t.barSize,
                minPointSize: t.minPointSize,
                maxBarSize: t.maxBarSize,
                isPanorama: r,
                hasCustomShape: t.shape != null,
            }),
            W.createElement(
                l,
                { zIndex: t.zIndex },
                W.createElement(nr, X({}, t, { id: e })),
            ),
        ),
    );
}
var ar = W.memo(ir, oe);
ar.displayName = `Bar`;
var or = [`axis`, `item`],
    sr = (0, W.forwardRef)((e, t) =>
        W.createElement(ye, {
            chartName: `BarChart`,
            defaultTooltipEventType: `axis`,
            validateTooltipEventTypes: or,
            tooltipPayloadSearcher: ee,
            categoricalChartProps: e,
            ref: t,
        }),
    ),
    cr = t(),
    $ = r(),
    lr = { count: { label: `Workers`, color: `var(--primary)` } };
function ur(e) {
    let t = (0, cr.c)(25),
        { online: n, idle: r, busy: i } = e,
        a;
    t[0] === n
        ? (a = t[1])
        : ((a = { status: `Online`, count: n }), (t[0] = n), (t[1] = a));
    let o;
    t[2] === r
        ? (o = t[3])
        : ((o = { status: `Idle`, count: r }), (t[2] = r), (t[3] = o));
    let s;
    t[4] === i
        ? (s = t[5])
        : ((s = { status: `Busy`, count: i }), (t[4] = i), (t[5] = s));
    let c;
    t[6] !== a || t[7] !== o || t[8] !== s
        ? ((c = [a, o, s]), (t[6] = a), (t[7] = o), (t[8] = s), (t[9] = c))
        : (c = t[9]);
    let l = c,
        u;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, $.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, $.jsx)(Ke, {
                      className: `text-base`,
                      children: `Worker Availability`,
                  }),
                  (0, $.jsx)(Ye, {
                      children: `Live distribution of online, idle, and busy workers.`,
                  }),
              ],
          })),
          (t[10] = u))
        : (u = t[10]);
    let d;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, $.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `Online now`,
          })),
          (t[11] = d))
        : (d = t[11]);
    let f;
    t[12] === n
        ? (f = t[13])
        : ((f = (0, $.jsxs)(qe, {
              className: `flex flex-row items-start justify-between gap-4`,
              children: [
                  u,
                  (0, $.jsxs)(`div`, {
                      className: `text-right`,
                      children: [
                          d,
                          (0, $.jsx)(`p`, {
                              className: `text-lg font-semibold text-foreground tabular-nums`,
                              children: n,
                          }),
                      ],
                  }),
              ],
          })),
          (t[12] = n),
          (t[13] = f));
    let p;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = { left: 8, right: 16 }), (t[14] = p))
        : (p = t[14]);
    let m, h, g;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, $.jsx)(pe, { horizontal: !1 })),
          (m = (0, $.jsx)(Ae, { type: `number`, allowDecimals: !1, hide: !0 })),
          (h = (0, $.jsx)(le, {
              dataKey: `status`,
              type: `category`,
              tickLine: !1,
              axisLine: !1,
              width: 56,
          })),
          (t[15] = m),
          (t[16] = h),
          (t[17] = g))
        : ((m = t[15]), (h = t[16]), (g = t[17]));
    let _, v;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, $.jsx)(Oe, { cursor: !1, content: (0, $.jsx)(Me, {}) })),
          (v = (0, $.jsx)(ar, {
              dataKey: `count`,
              fill: `var(--color-count)`,
              radius: 6,
              barSize: 28,
          })),
          (t[18] = _),
          (t[19] = v))
        : ((_ = t[18]), (v = t[19]));
    let y;
    t[20] === l
        ? (y = t[21])
        : ((y = (0, $.jsx)(Je, {
              children: (0, $.jsx)(Fe, {
                  config: lr,
                  className: `h-[240px] w-full`,
                  children: (0, $.jsxs)(sr, {
                      data: l,
                      layout: `vertical`,
                      margin: p,
                      accessibilityLayer: !0,
                      children: [g, m, h, _, v],
                  }),
              }),
          })),
          (t[20] = l),
          (t[21] = y));
    let b;
    return (
        t[22] !== y || t[23] !== f
            ? ((b = (0, $.jsxs)(Xe, { children: [f, y] })),
              (t[22] = y),
              (t[23] = f),
              (t[24] = b))
            : (b = t[24]),
        b
    );
}
export { ur as WorkerAvailabilityChart };
