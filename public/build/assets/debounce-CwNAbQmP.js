var e =
    (typeof globalThis == `object` && globalThis) ||
    (typeof window == `object` && window) ||
    (typeof self == `object` && self) ||
    (typeof global == `object` && global) ||
    (function () {
        return this;
    })();
function t(e, t, { signal: n, edges: r } = {}) {
    let i,
        a = null,
        o = r != null && r.includes(`leading`),
        s = r == null || r.includes(`trailing`),
        c = () => {
            a !== null && (e.apply(i, a), (i = void 0), (a = null));
        },
        l = () => {
            (s && c(), p());
        },
        u = null,
        d = () => {
            (u != null && clearTimeout(u),
                (u = setTimeout(() => {
                    ((u = null), l());
                }, t)));
        },
        f = () => {
            u !== null && (clearTimeout(u), (u = null));
        },
        p = () => {
            (f(), (i = void 0), (a = null));
        },
        m = () => {
            c();
        },
        h = function (...e) {
            if (n?.aborted) return;
            ((i = this), (a = e));
            let t = u == null;
            (d(), o && t && c());
        };
    return (
        (h.schedule = d),
        (h.cancel = p),
        (h.flush = m),
        n?.addEventListener(`abort`, p, { once: !0 }),
        h
    );
}
function n(e) {
    return e == null || (typeof e != `object` && typeof e != `function`);
}
function r(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function i(t) {
    return e.Buffer !== void 0 && e.Buffer.isBuffer(t);
}
function a(e) {
    return Object.getOwnPropertySymbols(e).filter((t) =>
        Object.prototype.propertyIsEnumerable.call(e, t),
    );
}
function o(e) {
    return e == null
        ? e === void 0
            ? `[object Undefined]`
            : `[object Null]`
        : Object.prototype.toString.call(e);
}
var s = `[object RegExp]`,
    c = `[object String]`,
    l = `[object Number]`,
    u = `[object Boolean]`,
    d = `[object Arguments]`,
    f = `[object Symbol]`,
    p = `[object Date]`,
    m = `[object Map]`,
    h = `[object Set]`,
    g = `[object Array]`,
    _ = `[object Function]`,
    v = `[object ArrayBuffer]`,
    y = `[object Object]`,
    ee = `[object Error]`,
    b = `[object DataView]`,
    x = `[object Uint8Array]`,
    S = `[object Uint8ClampedArray]`,
    C = `[object Uint16Array]`,
    w = `[object Uint32Array]`,
    T = `[object BigUint64Array]`,
    E = `[object Int8Array]`,
    D = `[object Int16Array]`,
    O = `[object Int32Array]`,
    k = `[object BigInt64Array]`,
    A = `[object Float32Array]`,
    j = `[object Float64Array]`;
function M(e) {
    return e === `__proto__`;
}
function N(e, t) {
    return e === t || (Number.isNaN(e) && Number.isNaN(t));
}
function te(e) {
    return Number.isSafeInteger(e) && e >= 0;
}
function P(e) {
    return e != null && typeof e != `function` && te(e.length);
}
function F(e) {
    return typeof e == `symbol` || e instanceof Symbol;
}
function I(e) {
    if (typeof e == `string`) return e;
    if (Array.isArray(e)) {
        let t = ``;
        for (let n = 0; n < e.length; n++)
            (n > 0 && (t += `,`), (t += I(e[n])));
        return t;
    }
    if (F(e)) return e.toString();
    let t = e + ``;
    return t === `0` && Object.is(Number(e), -0) ? `-0` : t;
}
function L(e) {
    return e == null ? `` : I(e);
}
function R(e) {
    var t;
    return typeof e == `string` || typeof e == `symbol`
        ? e
        : Object.is(
                e == null || (t = e.valueOf) == null ? void 0 : t.call(e),
                -0,
            )
          ? `-0`
          : String(e);
}
function z(e) {
    if (Array.isArray(e)) return e.map(R);
    if (typeof e == `symbol`) return [e];
    e = L(e);
    let t = [],
        n = e.length;
    if (n === 0) return t;
    let r = 0,
        i = ``,
        a = ``,
        o = !1,
        s = !1,
        c = /^-?\d+(?:\.\d+)?$/;
    for (e.charCodeAt(0) === 46 && t.push(``); r < n;) {
        let l = e[r];
        if (a)
            l === `\\` && r + 1 < n
                ? (r++, (i += e[r]))
                : l === a
                  ? (a = ``)
                  : (i += l);
        else if (o) {
            if (l === `"` || l === `'`) ((a = l), (s = !0));
            else if (l === `]`) {
                if (((o = !1), !s && i.includes(`.`) && !c.test(i))) {
                    let e = i.split(`.`);
                    for (let n = 0; n < e.length; n++)
                        e[n] !== `` && t.push(e[n]);
                } else t.push(i);
                i = ``;
            } else i += l;
        } else if (l === `[`) ((o = !0), (s = !1), (i &&= (t.push(i), ``)));
        else if (l === `.`) {
            i &&= (t.push(i), ``);
            let n = e[r + 1];
            (n === void 0 || n === `.`) && t.push(``);
        } else i += l;
        r++;
    }
    return (i && t.push(i), t);
}
var ne = Object.prototype.hasOwnProperty;
function B(e, t) {
    return ne.call(e, t);
}
var V = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function H(e) {
    switch (typeof e) {
        case `number`:
        case `symbol`:
            return !1;
        case `string`:
            return e === `` || e.startsWith(`.`) || e.endsWith(`.`)
                ? !1
                : V.test(e);
        default:
            return !1;
    }
}
function U(e, t, n) {
    if (e == null) return n;
    switch (typeof t) {
        case `string`: {
            if (M(t)) return n;
            let r = e[t];
            return r === void 0 ? (H(t) && !B(e, t) ? U(e, z(t), n) : n) : r;
        }
        case `number`:
        case `symbol`: {
            typeof t == `number` && (t = R(t));
            let r = e[t];
            return r === void 0 ? n : r;
        }
        default: {
            if (Array.isArray(t)) return W(e, t, n);
            if (((t = Object.is(t?.valueOf(), -0) ? `-0` : String(t)), M(t)))
                return n;
            let r = e[t];
            return r === void 0 ? n : r;
        }
    }
}
function W(e, t, n) {
    if (t.length === 0) return n;
    let r = e;
    for (let e = 0; e < t.length; e++) {
        if (r == null || M(t[e])) return n;
        r = r[t[e]];
    }
    return r === void 0 ? n : r;
}
function G(e) {
    return e !== null && (typeof e == `object` || typeof e == `function`);
}
function K(e) {
    return i(e);
}
function q(e) {
    return r(e);
}
function J(e, t) {
    return Y(e, void 0, e, new Map(), t);
}
function Y(e, t, r, i, a) {
    if (a != null) {
        let n = a(e, t, r, i);
        if (n !== void 0) return n;
    }
    if (n(e)) return e;
    if (i.has(e)) return i.get(e);
    if (Array.isArray(e)) {
        let t = Array(e.length);
        i.set(e, t);
        for (let n = 0; n < e.length; n++) t[n] = Y(e[n], n, r, i, a);
        return (
            B(e, `index`) && (t.index = e.index),
            B(e, `input`) && (t.input = e.input),
            t
        );
    }
    if (e instanceof Date) return new Date(e.getTime());
    if (e instanceof RegExp) {
        let t = new RegExp(e.source, e.flags);
        return ((t.lastIndex = e.lastIndex), t);
    }
    if (e instanceof Map) {
        let t = new Map();
        return (
            i.set(e, t),
            e.forEach((e, n) => {
                t.set(n, Y(e, n, r, i, a));
            }),
            t
        );
    }
    if (e instanceof Set) {
        let t = new Set();
        return (
            i.set(e, t),
            e.forEach((e) => {
                t.add(Y(e, void 0, r, i, a));
            }),
            t
        );
    }
    if (K(e)) return e.subarray();
    if (q(e)) {
        let t = new (Object.getPrototypeOf(e).constructor)(e.length);
        i.set(e, t);
        for (let n = 0; n < e.length; n++) t[n] = Y(e[n], n, r, i, a);
        return t;
    }
    if (
        e instanceof ArrayBuffer ||
        (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer)
    )
        return e.slice(0);
    if (e instanceof DataView) {
        let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
        return (i.set(e, t), X(t, e, r, i, a), t);
    }
    if (typeof File < `u` && e instanceof File) {
        let t = new File([e], e.name, { type: e.type });
        return (i.set(e, t), X(t, e, r, i, a), t);
    }
    if (typeof Blob < `u` && e instanceof Blob) {
        let t = new Blob([e], { type: e.type });
        return (i.set(e, t), X(t, e, r, i, a), t);
    }
    let s = o(e);
    if (s === `[object Error]`) return e === r ? {} : e;
    switch (s) {
        case l:
        case c:
        case u: {
            let t = new e.constructor(e.valueOf());
            return (i.set(e, t), X(t, e, r, i, a), t);
        }
        case d: {
            let t = {};
            return (
                i.set(e, t),
                X(t, e, r, i, a),
                (t.length = e.length),
                (t[Symbol.iterator] = e[Symbol.iterator]),
                t
            );
        }
    }
    if (typeof e == `object` && re(s)) {
        let t =
            s === `[object Object]` && typeof e.constructor != `function`
                ? {}
                : Object.create(Object.getPrototypeOf(e));
        return (i.set(e, t), X(t, e, r, i, a), t);
    }
    return e;
}
function X(e, t, n, r, i) {
    let o = [...Object.keys(t), ...a(t)];
    for (let a = 0; a < o.length; a++) {
        let s = o[a],
            c = Object.getOwnPropertyDescriptor(e, s);
        (c == null || c.writable) && (e[s] = Y(t[s], s, n, r, i));
    }
}
function re(e) {
    switch (e) {
        case d:
        case g:
        case v:
        case b:
        case u:
        case p:
        case A:
        case j:
        case E:
        case D:
        case O:
        case m:
        case l:
        case y:
        case s:
        case h:
        case c:
        case f:
        case x:
        case S:
        case C:
        case w:
            return !0;
        default:
            return !1;
    }
}
function ie(e) {
    return J(e);
}
function Z(e) {
    return typeof e == `object` && !!e && o(e) === `[object Arguments]`;
}
var ae = /^(?:0|[1-9]\d*)$/;
function Q(e, t = 2 ** 53 - 1) {
    switch (typeof e) {
        case `number`:
            return Number.isInteger(e) && e >= 0 && e < t;
        case `symbol`:
            return !1;
        case `string`:
            return ae.test(e);
    }
}
function $(e, t) {
    let n;
    if (
        ((n = Array.isArray(t)
            ? t
            : typeof t == `string` && H(t) && !(t in Object(e))
              ? z(t)
              : [t]),
        n.length === 0)
    )
        return !1;
    let r = e;
    for (let e = 0; e < n.length; e++) {
        let t = R(n[e]);
        if (
            (r == null || !B(r, t)) &&
            !((Array.isArray(r) || Z(r)) && Q(t) && Number(t) < r.length)
        )
            return !1;
        r = r[t];
    }
    return !0;
}
var oe = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    se = /^\w*$/;
function ce(e, t) {
    return Array.isArray(e)
        ? !1
        : typeof e == `number` || typeof e == `boolean` || e == null || F(e)
          ? !0
          : (typeof e == `string` && (se.test(e) || !oe.test(e))) ||
            (t != null && B(t, e));
}
function le(e, n = 0, r = {}) {
    typeof r != `object` && (r = {});
    let { leading: i = !1, trailing: a = !0, maxWait: o } = r,
        s = [, ,];
    (i && (s[0] = `leading`), a && (s[1] = `trailing`));
    let c,
        l = null,
        u = t(
            function (...t) {
                ((c = e.apply(this, t)), (l = null));
            },
            n,
            { edges: s },
        ),
        d = function (...t) {
            return o != null &&
                (l === null && (l = Date.now()), Date.now() - l >= o)
                ? ((i || a) && (c = e.apply(this, t)),
                  (l = Date.now()),
                  u.cancel(),
                  u.schedule(),
                  c)
                : (u.apply(this, t), c);
        };
    return ((d.cancel = u.cancel), (d.flush = () => (u.flush(), c)), d);
}
export {
    D as A,
    C as B,
    u as C,
    A as D,
    ee as E,
    y as F,
    a as G,
    x as H,
    s as I,
    n as J,
    i as K,
    h as L,
    E as M,
    m as N,
    j as O,
    l as P,
    c as R,
    T as S,
    p as T,
    S as U,
    w as V,
    o as W,
    M as _,
    Z as a,
    g as b,
    G as c,
    z as d,
    R as f,
    N as g,
    P as h,
    Q as i,
    O as j,
    _ as k,
    U as l,
    F as m,
    ce as n,
    ie as o,
    L as p,
    r as q,
    $ as r,
    q as s,
    le as t,
    B as u,
    d as v,
    b as w,
    k as x,
    v as y,
    f as z,
};
