import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './clsx-DB0hHKMi.js';
import {
    $ as a,
    A as o,
    B as s,
    Bt as c,
    C as l,
    Ct as u,
    E as d,
    I as f,
    It as p,
    K as m,
    L as h,
    Lt as g,
    M as _,
    N as v,
    P as y,
    Q as b,
    Rt as x,
    S,
    St as C,
    Tt as w,
    U as T,
    X as E,
    Y as D,
    Z as O,
    _ as ee,
    _t as te,
    a as ne,
    b as re,
    bt as k,
    c as A,
    ct as j,
    d as ie,
    et as ae,
    f as oe,
    ft as M,
    g as se,
    gt as ce,
    h as le,
    ht as ue,
    i as de,
    l as fe,
    lt as pe,
    m as me,
    n as he,
    o as ge,
    ot as N,
    p as _e,
    pt as P,
    q as ve,
    r as ye,
    rt as F,
    s as I,
    st as be,
    t as xe,
    u as Se,
    ut as Ce,
    w as we,
    x as Te,
    xt as Ee,
    y as De,
    zt as L,
} from './chart-DTLe2TC4.js';
import {
    a as Oe,
    i as ke,
    n as Ae,
    r as je,
    t as Me,
} from './card-yu7HIpAT.js';
var R = e(n());
function z() {
    return (
        (z = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        z.apply(null, arguments)
    );
}
var B = (e) => {
        var { cx: t, cy: n, r, className: a } = e,
            o = i(`recharts-dot`, a);
        return u(t) && u(n) && u(r)
            ? R.createElement(
                  `circle`,
                  z({}, L(e), te(e), { className: o, cx: t, cy: n, r }),
              )
            : null;
    },
    Ne = [`points`];
function V(e, t) {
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
function H(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? V(Object(n), !0).forEach(function (t) {
                  Pe(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : V(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Pe(e, t, n) {
    return (
        (t = Fe(t)) in e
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
function Fe(e) {
    var t = Ie(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Ie(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function U() {
    return (
        (U = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        U.apply(null, arguments)
    );
}
function Le(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Re(e, t);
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
function Re(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function ze(e) {
    var { option: t, dotProps: n, className: r } = e;
    if ((0, R.isValidElement)(t)) return (0, R.cloneElement)(t, n);
    if (typeof t == `function`) return t(n);
    var a = i(r, typeof t == `boolean` ? `` : t.className),
        o = n ?? {},
        { points: s } = o,
        c = Le(o, Ne);
    return R.createElement(B, U({}, c, { className: a }));
}
function Be(e, t) {
    return e == null ? !1 : t ? !0 : e.length === 1;
}
function Ve(e) {
    var {
        points: t,
        dot: n,
        className: r,
        dotClassName: i,
        dataKey: a,
        baseProps: o,
        needClip: s,
        clipPathId: c,
        zIndex: u = h.scatter,
    } = e;
    if (!Be(t, n)) return null;
    var d = De(n),
        f = x(n),
        m = t.map((e, r) => {
            var s = H(
                H(H({ r: 3 }, o), f),
                {},
                {
                    index: r,
                    cx: e.x ?? void 0,
                    cy: e.y ?? void 0,
                    dataKey: a,
                    value: e.value,
                    payload: e.payload,
                    points: t,
                },
            );
            return R.createElement(ze, {
                key: `dot-${r}`,
                option: n,
                dotProps: s,
                className: i,
            });
        }),
        g = {};
    return (
        s &&
            c != null &&
            (g.clipPath = `url(#clipPath-${d ? `` : `dots-`}${c})`),
        R.createElement(
            l,
            { zIndex: u },
            R.createElement(p, U({ className: r }, g), m),
        )
    );
}
function W(e, t) {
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
function G(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? W(Object(n), !0).forEach(function (t) {
                  He(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : W(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function He(e, t, n) {
    return (
        (t = Ue(t)) in e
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
function Ue(e) {
    var t = We(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function We(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Ge = (e) => {
    var {
        point: t,
        childIndex: n,
        mainColor: r,
        activeDot: i,
        dataKey: a,
        clipPath: o,
    } = e;
    if (i === !1 || t.x == null || t.y == null) return null;
    var s = G(
            G(
                G(
                    {},
                    {
                        index: n,
                        dataKey: a,
                        cx: t.x,
                        cy: t.y,
                        r: 4,
                        fill: r ?? `none`,
                        strokeWidth: 2,
                        stroke: `#fff`,
                        payload: t.payload,
                        value: t.value,
                    },
                ),
                c(i),
            ),
            te(i),
        ),
        l = (0, R.isValidElement)(i)
            ? (0, R.cloneElement)(i, s)
            : typeof i == `function`
              ? i(s)
              : R.createElement(B, s);
    return R.createElement(
        p,
        { className: `recharts-active-dot`, clipPath: o },
        l,
    );
};
function K(e) {
    var {
            points: t,
            mainColor: n,
            activeDot: r,
            itemDataKey: i,
            clipPath: a,
            zIndex: o = h.activeDot,
        } = e,
        s = ue(d),
        c = oe();
    if (t == null || c == null) return null;
    var u = t.find((e) => c.includes(e.payload));
    return C(u)
        ? null
        : R.createElement(
              l,
              { zIndex: o },
              R.createElement(Ge, {
                  point: u,
                  childIndex: Number(s),
                  mainColor: n,
                  dataKey: i,
                  activeDot: r,
                  clipPath: a,
              }),
          );
}
function Ke(e) {
    var t = c(e),
        n = 3,
        r = 2;
    if (t != null) {
        var { r: i, strokeWidth: a } = t,
            o = Number(i),
            s = Number(a);
        return (
            (Number.isNaN(o) || o < 0) && (o = n),
            (Number.isNaN(s) || s < 0) && (s = r),
            { r: o, strokeWidth: s }
        );
    }
    return { r: n, strokeWidth: r };
}
var q = (e, t, n) => o(e, `xAxis`, I(e, t), n),
    J = (e, t, n) => v(e, `xAxis`, I(e, t), n),
    qe = (e, t, n) => o(e, `yAxis`, A(e, t), n),
    Je = (e, t, n) => v(e, `yAxis`, A(e, t), n),
    Ye = P([O, q, qe, J, Je], (e, t, n, r, i) =>
        Ce(e, `xAxis`) ? F(t, r, !1) : F(n, i, !1),
    ),
    Xe = P([y, (e, t) => t], (e, t) =>
        e.filter((e) => e.type === `area`).find((e) => e.id === t),
    ),
    Ze = (e) => {
        var t = O(e);
        return Ce(t, `xAxis`) ? `yAxis` : `xAxis`;
    },
    Qe = (e, t) => (Ze(e) === `yAxis` ? A(e, t) : I(e, t)),
    $e = P([Xe, (e, t, n) => _(e, Ze(e), Qe(e, t), n)], (e, t) => {
        if (e != null && t != null) {
            var { stackId: n } = e,
                r = f(e);
            if (n != null && r != null) {
                var i = t[n]?.stackedData?.find((e) => e.key === r);
                if (i != null) return i.map((e) => [e[0], e[1]]);
            }
        }
    }),
    et = P(
        [O, q, qe, J, Je, $e, T, Ye, Xe, s],
        (e, t, n, r, i, a, o, s, c, l) => {
            var { chartData: u, dataStartIndex: d, dataEndIndex: f } = o;
            if (
                !(
                    c == null ||
                    (e !== `horizontal` && e !== `vertical`) ||
                    t == null ||
                    n == null ||
                    r == null ||
                    i == null ||
                    r.length === 0 ||
                    i.length === 0 ||
                    s == null
                )
            ) {
                var { data: p } = c,
                    m = p && p.length > 0 ? p : u?.slice(d, f + 1);
                if (m != null)
                    return St({
                        layout: e,
                        xAxis: t,
                        yAxis: n,
                        xAxisTicks: r,
                        yAxisTicks: i,
                        dataStartIndex: d,
                        areaSettings: c,
                        stackedData: a,
                        displayedData: m,
                        chartBaseValue: l,
                        bandSize: s,
                    });
            }
        },
    ),
    tt = [`id`],
    nt = [
        `activeDot`,
        `animationBegin`,
        `animationDuration`,
        `animationEasing`,
        `connectNulls`,
        `dot`,
        `fill`,
        `fillOpacity`,
        `hide`,
        `isAnimationActive`,
        `legendType`,
        `stroke`,
        `xAxisId`,
        `yAxisId`,
    ];
function Y() {
    return (
        (Y = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Y.apply(null, arguments)
    );
}
function rt(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = it(e, t);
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
function it(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function X(e, t) {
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
            ? X(Object(n), !0).forEach(function (t) {
                  at(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : X(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function at(e, t, n) {
    return (
        (t = ot(t)) in e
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
function ot(e) {
    var t = st(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function st(e, t) {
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
    return e && e !== `none` ? e : t;
}
var ct = (e) => {
        var {
            dataKey: t,
            name: n,
            stroke: r,
            fill: i,
            legendType: a,
            hide: o,
        } = e;
        return [
            {
                inactive: o,
                dataKey: t,
                type: a,
                color: Q(r, i),
                value: j(n, t),
                payload: e,
            },
        ];
    },
    lt = R.memo((e) => {
        var {
                dataKey: t,
                data: n,
                stroke: r,
                strokeWidth: i,
                fill: a,
                name: o,
                hide: s,
                unit: c,
                tooltipType: l,
                id: u,
            } = e,
            d = {
                dataDefinedOnItem: n,
                getPosition: w,
                settings: {
                    stroke: r,
                    strokeWidth: i,
                    fill: a,
                    dataKey: t,
                    nameKey: void 0,
                    name: j(o, t),
                    hide: s,
                    type: l,
                    color: Q(r, a),
                    unit: c,
                    graphicalItemId: u,
                },
            };
        return R.createElement(ee, { tooltipEntrySettings: d });
    });
function ut(e) {
    var { clipPathId: t, points: n, props: r } = e,
        { needClip: i, dot: a, dataKey: o } = r,
        s = L(r);
    return R.createElement(Ve, {
        points: n,
        dot: a,
        className: `recharts-area-dots`,
        dotClassName: `recharts-area-dot`,
        dataKey: o,
        baseProps: s,
        needClip: i,
        clipPathId: t,
    });
}
function dt(e) {
    var { showLabels: t, children: n, points: r } = e,
        i = r.map((e) => {
            var t = {
                x: e.x ?? 0,
                y: e.y ?? 0,
                width: 0,
                lowerWidth: 0,
                upperWidth: 0,
                height: 0,
            };
            return Z(
                Z({}, t),
                {},
                {
                    value: e.value,
                    payload: e.payload,
                    parentViewBox: void 0,
                    viewBox: t,
                    fill: void 0,
                },
            );
        });
    return R.createElement(re, { value: t ? i : void 0 }, n);
}
function ft(e) {
    var { points: t, baseLine: n, needClip: r, clipPathId: i, props: a } = e,
        { layout: o, type: s, stroke: c, connectNulls: l, isRange: u } = a,
        { id: d } = a,
        f = rt(a, tt),
        m = L(f),
        h = g(f);
    return R.createElement(
        R.Fragment,
        null,
        t?.length > 1 &&
            R.createElement(
                p,
                { clipPath: r ? `url(#clipPath-${i})` : void 0 },
                R.createElement(
                    D,
                    Y({}, h, {
                        id: d,
                        points: t,
                        connectNulls: l,
                        type: s,
                        baseLine: n,
                        layout: o,
                        stroke: `none`,
                        className: `recharts-area-area`,
                    }),
                ),
                c !== `none` &&
                    R.createElement(
                        D,
                        Y({}, m, {
                            className: `recharts-area-curve`,
                            layout: o,
                            type: s,
                            connectNulls: l,
                            fill: `none`,
                            points: t,
                        }),
                    ),
                c !== `none` &&
                    u &&
                    Array.isArray(n) &&
                    R.createElement(
                        D,
                        Y({}, m, {
                            className: `recharts-area-curve`,
                            layout: o,
                            type: s,
                            connectNulls: l,
                            fill: `none`,
                            points: n,
                        }),
                    ),
            ),
        R.createElement(ut, { points: t, props: f, clipPathId: i }),
    );
}
function pt(e) {
    var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e,
        a = r[0]?.y,
        o = r[r.length - 1]?.y;
    if (!M(a) || !M(o)) return null;
    var s = t * Math.abs(a - o),
        c = Math.max(...r.map((e) => e.x || 0));
    return (
        u(n)
            ? (c = Math.max(n, c))
            : n &&
              Array.isArray(n) &&
              n.length &&
              (c = Math.max(...n.map((e) => e.x || 0), c)),
        u(c)
            ? R.createElement(`rect`, {
                  x: 0,
                  y: a < o ? a : a - s,
                  width: c + (i ? parseInt(`${i}`, 10) : 1),
                  height: Math.floor(s),
              })
            : null
    );
}
function mt(e) {
    var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e,
        a = r[0]?.x,
        o = r[r.length - 1]?.x;
    if (!M(a) || !M(o)) return null;
    var s = t * Math.abs(a - o),
        c = Math.max(...r.map((e) => e.y || 0));
    return (
        u(n)
            ? (c = Math.max(n, c))
            : n &&
              Array.isArray(n) &&
              n.length &&
              (c = Math.max(...n.map((e) => e.y || 0), c)),
        u(c)
            ? R.createElement(`rect`, {
                  x: a < o ? a : a - s,
                  y: 0,
                  width: s,
                  height: Math.floor(c + (i ? parseInt(`${i}`, 10) : 1)),
              })
            : null
    );
}
function ht(e) {
    var { alpha: t, layout: n, points: r, baseLine: i, strokeWidth: a } = e;
    return n === `vertical`
        ? R.createElement(pt, {
              alpha: t,
              points: r,
              baseLine: i,
              strokeWidth: a,
          })
        : R.createElement(mt, {
              alpha: t,
              points: r,
              baseLine: i,
              strokeWidth: a,
          });
}
function gt(e) {
    var {
            needClip: t,
            clipPathId: n,
            props: r,
            previousPointsRef: i,
            previousBaselineRef: a,
        } = e,
        {
            points: o,
            baseLine: s,
            isAnimationActive: c,
            animationBegin: l,
            animationDuration: d,
            animationEasing: f,
            onAnimationStart: h,
            onAnimationEnd: g,
        } = r,
        _ = (0, R.useMemo)(() => ({ points: o, baseLine: s }), [o, s]),
        v = m(_, `recharts-area-`),
        y = b(),
        [x, S] = (0, R.useState)(!1),
        w = !x,
        T = (0, R.useCallback)(() => {
            (typeof g == `function` && g(), S(!1));
        }, [g]),
        E = (0, R.useCallback)(() => {
            (typeof h == `function` && h(), S(!0));
        }, [h]);
    if (y == null) return null;
    var D = i.current,
        O = a.current;
    return R.createElement(
        dt,
        { showLabels: w, points: o },
        r.children,
        R.createElement(
            ve,
            {
                animationId: v,
                begin: l,
                duration: d,
                isActive: c,
                easing: f,
                onAnimationEnd: T,
                onAnimationStart: E,
                key: v,
            },
            (e) => {
                if (D) {
                    var l = D.length / o.length,
                        d =
                            e === 1
                                ? o
                                : o.map((t, n) => {
                                      var r = Math.floor(n * l);
                                      if (D[r]) {
                                          var i = D[r];
                                          return Z(
                                              Z({}, t),
                                              {},
                                              {
                                                  x: k(i.x, t.x, e),
                                                  y: k(i.y, t.y, e),
                                              },
                                          );
                                      }
                                      return t;
                                  }),
                        f = u(s)
                            ? k(O, s, e)
                            : C(s) || Ee(s)
                              ? k(O, 0, e)
                              : s.map((t, n) => {
                                    var r = Math.floor(n * l);
                                    if (Array.isArray(O) && O[r]) {
                                        var i = O[r];
                                        return Z(
                                            Z({}, t),
                                            {},
                                            {
                                                x: k(i.x, t.x, e),
                                                y: k(i.y, t.y, e),
                                            },
                                        );
                                    }
                                    return t;
                                });
                    return (
                        e > 0 && ((i.current = d), (a.current = f)),
                        R.createElement(ft, {
                            points: d,
                            baseLine: f,
                            needClip: t,
                            clipPathId: n,
                            props: r,
                        })
                    );
                }
                return (
                    e > 0 && ((i.current = o), (a.current = s)),
                    R.createElement(
                        p,
                        null,
                        c &&
                            R.createElement(
                                `defs`,
                                null,
                                R.createElement(
                                    `clipPath`,
                                    { id: `animationClipPath-${n}` },
                                    R.createElement(ht, {
                                        alpha: e,
                                        points: o,
                                        baseLine: s,
                                        layout: y,
                                        strokeWidth: r.strokeWidth,
                                    }),
                                ),
                            ),
                        R.createElement(
                            p,
                            { clipPath: `url(#animationClipPath-${n})` },
                            R.createElement(ft, {
                                points: o,
                                baseLine: s,
                                needClip: t,
                                clipPathId: n,
                                props: r,
                            }),
                        ),
                    )
                );
            },
        ),
        R.createElement(Te, { label: r.label }),
    );
}
function _t(e) {
    var { needClip: t, clipPathId: n, props: r } = e,
        i = (0, R.useRef)(null),
        a = (0, R.useRef)();
    return R.createElement(gt, {
        needClip: t,
        clipPathId: n,
        props: r,
        previousPointsRef: i,
        previousBaselineRef: a,
    });
}
var vt = class extends R.PureComponent {
        render() {
            var {
                hide: e,
                dot: t,
                points: n,
                className: r,
                top: a,
                left: o,
                needClip: s,
                xAxisId: c,
                yAxisId: u,
                width: d,
                height: f,
                id: m,
                baseLine: h,
                zIndex: g,
            } = this.props;
            if (e) return null;
            var _ = i(`recharts-area`, r),
                v = m,
                { r: y, strokeWidth: b } = Ke(t),
                x = De(t),
                S = y * 2 + b,
                C = s ? `url(#clipPath-${x ? `` : `dots-`}${v})` : void 0;
            return R.createElement(
                l,
                { zIndex: g },
                R.createElement(
                    p,
                    { className: _ },
                    s &&
                        R.createElement(
                            `defs`,
                            null,
                            R.createElement(fe, {
                                clipPathId: v,
                                xAxisId: c,
                                yAxisId: u,
                            }),
                            !x &&
                                R.createElement(
                                    `clipPath`,
                                    { id: `clipPath-dots-${v}` },
                                    R.createElement(`rect`, {
                                        x: o - S / 2,
                                        y: a - S / 2,
                                        width: d + S,
                                        height: f + S,
                                    }),
                                ),
                        ),
                    R.createElement(_t, {
                        needClip: s,
                        clipPathId: v,
                        props: this.props,
                    }),
                ),
                R.createElement(K, {
                    points: n,
                    mainColor: Q(this.props.stroke, this.props.fill),
                    itemDataKey: this.props.dataKey,
                    activeDot: this.props.activeDot,
                    clipPath: C,
                }),
                this.props.isRange &&
                    Array.isArray(h) &&
                    R.createElement(K, {
                        points: h,
                        mainColor: Q(this.props.stroke, this.props.fill),
                        itemDataKey: this.props.dataKey,
                        activeDot: this.props.activeDot,
                        clipPath: C,
                    }),
            );
        }
    },
    yt = {
        activeDot: !0,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
        connectNulls: !1,
        dot: !1,
        fill: `#3182bd`,
        fillOpacity: 0.6,
        hide: !1,
        isAnimationActive: `auto`,
        legendType: `line`,
        stroke: `#3182bd`,
        strokeWidth: 1,
        type: `linear`,
        label: !1,
        xAxisId: 0,
        yAxisId: 0,
        zIndex: h.area,
    };
function bt(e) {
    var {
            activeDot: t,
            animationBegin: n,
            animationDuration: r,
            animationEasing: i,
            connectNulls: o,
            dot: s,
            fill: c,
            fillOpacity: l,
            hide: u,
            isAnimationActive: d,
            legendType: f,
            stroke: p,
            xAxisId: m,
            yAxisId: h,
        } = e,
        g = rt(e, nt),
        _ = a(),
        v = we(),
        { needClip: y } = Se(m, h),
        b = ae(),
        {
            points: x,
            isRange: S,
            baseLine: C,
        } = ue((t) => et(t, e.id, b)) ?? {},
        w = _e();
    if (
        (_ !== `horizontal` && _ !== `vertical`) ||
        w == null ||
        (v !== `AreaChart` && v !== `ComposedChart`)
    )
        return null;
    var { height: T, width: E, x: D, y: O } = w;
    return !x || !x.length
        ? null
        : R.createElement(
              vt,
              Y({}, g, {
                  activeDot: t,
                  animationBegin: n,
                  animationDuration: r,
                  animationEasing: i,
                  baseLine: C,
                  connectNulls: o,
                  dot: s,
                  fill: c,
                  fillOpacity: l,
                  height: T,
                  hide: u,
                  layout: _,
                  isAnimationActive: d,
                  isRange: S,
                  legendType: f,
                  needClip: y,
                  points: x,
                  stroke: p,
                  width: E,
                  left: D,
                  top: O,
                  xAxisId: m,
                  yAxisId: h,
              }),
          );
}
var xt = (e, t, n, r, i) => {
    var a = n ?? t;
    if (u(a)) return a;
    var o = e === `horizontal` ? i : r,
        s = o.scale.domain();
    if (o.type === `number`) {
        var c = Math.max(s[0], s[1]),
            l = Math.min(s[0], s[1]);
        return a === `dataMin`
            ? l
            : a === `dataMax` || c < 0
              ? c
              : Math.max(Math.min(s[0], s[1]), 0);
    }
    return a === `dataMin` ? s[0] : a === `dataMax` ? s[1] : s[0];
};
function St(e) {
    var {
            areaSettings: { connectNulls: t, baseValue: n, dataKey: r },
            stackedData: i,
            layout: a,
            chartBaseValue: o,
            xAxis: s,
            yAxis: c,
            displayedData: l,
            dataStartIndex: u,
            xAxisTicks: d,
            yAxisTicks: f,
            bandSize: p,
        } = e,
        m = i && i.length,
        h = xt(a, o, n, s, c),
        g = a === `horizontal`,
        _ = !1,
        v = l.map((e, n) => {
            var a;
            if (m) a = i[u + n];
            else {
                var o = pe(e, r);
                Array.isArray(o) ? ((a = o), (_ = !0)) : (a = [h, o]);
            }
            var l = a?.[1] ?? null,
                v = l == null || (m && !t && pe(e, r) == null);
            return g
                ? {
                      x: N({
                          axis: s,
                          ticks: d,
                          bandSize: p,
                          entry: e,
                          index: n,
                      }),
                      y: v ? null : (c.scale.map(l) ?? null),
                      value: a,
                      payload: e,
                  }
                : {
                      x: v ? null : (s.scale.map(l) ?? null),
                      y: N({
                          axis: c,
                          ticks: f,
                          bandSize: p,
                          entry: e,
                          index: n,
                      }),
                      value: a,
                      payload: e,
                  };
        });
    return {
        points: v,
        baseLine:
            (m || _
                ? v.map((e) => {
                      var t = Array.isArray(e.value) ? e.value[0] : null;
                      return g
                          ? {
                                x: e.x,
                                y:
                                    t != null && e.y != null
                                        ? (c.scale.map(t) ?? null)
                                        : null,
                                payload: e.payload,
                            }
                          : {
                                x: t == null ? null : (s.scale.map(t) ?? null),
                                y: e.y,
                                payload: e.payload,
                            };
                  })
                : g
                  ? c.scale.map(h)
                  : s.scale.map(h)) ?? 0,
        isRange: _,
    };
}
function Ct(e) {
    var t = ce(e, yt),
        n = ae();
    return R.createElement(le, { id: t.id, type: `area` }, (e) =>
        R.createElement(
            R.Fragment,
            null,
            R.createElement(se, { legendPayload: ct(t) }),
            R.createElement(lt, {
                dataKey: t.dataKey,
                data: t.data,
                stroke: t.stroke,
                strokeWidth: t.strokeWidth,
                fill: t.fill,
                name: t.name,
                hide: t.hide,
                unit: t.unit,
                tooltipType: t.tooltipType,
                id: e,
            }),
            R.createElement(me, {
                type: `area`,
                id: e,
                data: t.data,
                dataKey: t.dataKey,
                xAxisId: t.xAxisId,
                yAxisId: t.yAxisId,
                zAxisId: 0,
                stackId: be(t.stackId),
                hide: t.hide,
                barSize: void 0,
                baseValue: t.baseValue,
                isPanorama: n,
                connectNulls: t.connectNulls,
            }),
            R.createElement(bt, Y({}, t, { id: e })),
        ),
    );
}
var wt = R.memo(Ct, E);
wt.displayName = `Area`;
var Tt = [`axis`],
    Et = (0, R.forwardRef)((e, t) =>
        R.createElement(de, {
            chartName: `AreaChart`,
            defaultTooltipEventType: `axis`,
            validateTooltipEventTypes: Tt,
            tooltipPayloadSearcher: S,
            categoricalChartProps: e,
            ref: t,
        }),
    ),
    Dt = t(),
    $ = r(),
    Ot = { bookings: { label: `Bookings`, color: `var(--primary)` } };
function kt(e) {
    let t = (0, Dt.c)(17),
        { data: n } = e,
        r;
    t[0] === n ? (r = t[1]) : ((r = n.reduce(At, 0)), (t[0] = n), (t[1] = r));
    let i = r,
        a;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, $.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, $.jsx)(Oe, {
                      className: `text-base`,
                      children: `7-Day Bookings Trend`,
                  }),
                  (0, $.jsx)(je, {
                      children: `Daily booking volume over the past week.`,
                  }),
              ],
          })),
          (t[2] = a))
        : (a = t[2]);
    let o;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((o = (0, $.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `7d total`,
          })),
          (t[3] = o))
        : (o = t[3]);
    let s;
    t[4] === i
        ? (s = t[5])
        : ((s = (0, $.jsxs)(ke, {
              className: `flex flex-row items-start justify-between gap-4`,
              children: [
                  a,
                  (0, $.jsxs)(`div`, {
                      className: `text-right`,
                      children: [
                          o,
                          (0, $.jsx)(`p`, {
                              className: `text-lg font-semibold text-foreground tabular-nums`,
                              children: i,
                          }),
                      ],
                  }),
              ],
          })),
          (t[4] = i),
          (t[5] = s));
    let c, l, u, d;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, $.jsx)(`defs`, {
              children: (0, $.jsxs)(`linearGradient`, {
                  id: `fillBookings`,
                  x1: `0`,
                  y1: `0`,
                  x2: `0`,
                  y2: `1`,
                  children: [
                      (0, $.jsx)(`stop`, {
                          offset: `5%`,
                          stopColor: `var(--color-bookings)`,
                          stopOpacity: 0.35,
                      }),
                      (0, $.jsx)(`stop`, {
                          offset: `95%`,
                          stopColor: `var(--color-bookings)`,
                          stopOpacity: 0.02,
                      }),
                  ],
              }),
          })),
          (l = (0, $.jsx)(ie, { vertical: !1 })),
          (u = (0, $.jsx)(ge, {
              dataKey: `date`,
              tickLine: !1,
              tickMargin: 10,
              axisLine: !1,
          })),
          (d = (0, $.jsx)(ne, {
              allowDecimals: !1,
              tickLine: !1,
              axisLine: !1,
              width: 30,
          })),
          (t[6] = c),
          (t[7] = l),
          (t[8] = u),
          (t[9] = d))
        : ((c = t[6]), (l = t[7]), (u = t[8]), (d = t[9]));
    let f, p;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, $.jsx)(he, { cursor: !1, content: (0, $.jsx)(ye, {}) })),
          (f = (0, $.jsx)(wt, {
              dataKey: `bookings`,
              type: `monotone`,
              fill: `url(#fillBookings)`,
              stroke: `var(--color-bookings)`,
              strokeWidth: 2,
          })),
          (t[10] = f),
          (t[11] = p))
        : ((f = t[10]), (p = t[11]));
    let m;
    t[12] === n
        ? (m = t[13])
        : ((m = (0, $.jsx)(Ae, {
              children: (0, $.jsx)(xe, {
                  config: Ot,
                  className: `h-[240px] w-full`,
                  children: (0, $.jsxs)(Et, {
                      data: n,
                      accessibilityLayer: !0,
                      children: [c, l, u, d, p, f],
                  }),
              }),
          })),
          (t[12] = n),
          (t[13] = m));
    let h;
    return (
        t[14] !== m || t[15] !== s
            ? ((h = (0, $.jsxs)(Me, { children: [s, m] })),
              (t[14] = m),
              (t[15] = s),
              (t[16] = h))
            : (h = t[16]),
        h
    );
}
function At(e, t) {
    return e + t.bookings;
}
export { kt as BookingsTrendChart };
