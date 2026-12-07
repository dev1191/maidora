import { n as e, r as t, t as n } from './rolldown-runtime-XKyaHtl9.js';
import {
    J as r,
    W as i,
    c as a,
    d as o,
    f as s,
    g as c,
    h as l,
    i as u,
    l as d,
    m as f,
    n as p,
    o as m,
    r as h,
    t as g,
    u as _,
} from './debounce-CwNAbQmP.js';
import { n as v, r as y, t as b } from './jsx-runtime-JNKNqq_b.js';
import { t as x } from './react-dom-BNLAtFOq.js';
import { t as S } from './clsx-DB0hHKMi.js';
import { t as C } from './dist-wxbqfqV1.js';
import { t as w } from './with-selector-BJvksL_U.js';
function T(e, t = 1) {
    let n = [],
        r = Math.floor(t),
        i = (e, t) => {
            for (let a = 0; a < e.length; a++) {
                let o = e[a];
                Array.isArray(o) && t < r ? i(o, t + 1) : n.push(o);
            }
        };
    return (i(e, 0), n);
}
function E(e, t) {
    let n = new Map();
    for (let r = 0; r < e.length; r++) {
        let i = e[r],
            a = t(i, r, e);
        n.has(a) || n.set(a, i);
    }
    return Array.from(n.values());
}
function D(e, t) {
    return function (...n) {
        return e.apply(this, n.slice(0, t));
    };
}
function O(e) {
    return e;
}
function k(e) {
    return function (t) {
        return d(t, e);
    };
}
function ee(e, t, n) {
    return typeof n == `function`
        ? te(
              e,
              t,
              function e(t, r, i, a, o, s) {
                  let c = n(t, r, i, a, o, s);
                  return c === void 0 ? te(t, r, e, s, !1) : !!c;
              },
              new Map(),
              !0,
          )
        : ee(e, t, () => void 0);
}
function te(e, t, n, r, i = !1) {
    if (t === e) return !0;
    switch (typeof t) {
        case `object`:
            return ne(e, t, n, r, i);
        case `function`:
            return Object.keys(t).length > 0
                ? te(e, Object.assign({}, t), n, r, i)
                : c(e, t);
        default:
            return a(e) && i ? typeof t != `string` || t === `` : c(e, t);
    }
}
function ne(e, t, n, a, o = !1) {
    if (t == null) return !0;
    if (Array.isArray(t)) return re(e, t, n, a);
    if (t instanceof Map) return A(e, t, n, a);
    if (t instanceof Set) return ie(e, t, n, a);
    let s = Object.keys(t);
    if (e == null) return o && s.length === 0;
    if (o) r(e) && (e = Object(e));
    else {
        if (i(t) === `[object Error]`)
            return (
                i(e) === `[object Error]` &&
                e.name === t.name &&
                e.message === t.message
            );
        let n = i(e);
        if (n !== `[object Object]` && n !== `[object Arguments]`) return !1;
    }
    if (s.length === 0) return !0;
    if (a?.has(t)) return a.get(t) === e;
    a?.set(t, e);
    try {
        for (let r = 0; r < s.length; r++) {
            let i = s[r];
            if (
                !(i in e) ||
                (t[i] === void 0 && e[i] !== void 0) ||
                (t[i] === null && e[i] !== null) ||
                !n(e[i], t[i], i, e, t, a)
            )
                return !1;
        }
        return !0;
    } finally {
        a?.delete(t);
    }
}
function A(e, t, n, r) {
    if (t.size === 0) return !0;
    if (!(e instanceof Map)) return !1;
    for (let [i, a] of t.entries())
        if (n(e.get(i), a, i, e, t, r) === !1) return !1;
    return !0;
}
function re(e, t, n, r) {
    if (t.length === 0) return !0;
    if (!Array.isArray(e)) return !1;
    let i = new Set();
    for (let a = 0; a < t.length; a++) {
        let o = t[a],
            s = !1;
        for (let c = 0; c < e.length; c++) {
            if (i.has(c)) continue;
            let l = e[c],
                u = !1;
            if ((n(l, o, a, e, t, r) && (u = !0), u)) {
                (i.add(c), (s = !0));
                break;
            }
        }
        if (!s) return !1;
    }
    return !0;
}
function ie(e, t, n, r) {
    return t.size === 0 || (e instanceof Set && re([...e], [...t], n, r));
}
function ae(e, t) {
    return ee(e, t, () => void 0);
}
function oe(e) {
    return ((e = m(e)), (t) => ae(t, e));
}
function se(e, t) {
    switch (typeof e) {
        case `object`:
            Object.is(e?.valueOf(), -0) && (e = `-0`);
            break;
        case `number`:
            e = s(e);
    }
    return (
        (t = m(t)),
        function (n) {
            let r = d(n, e);
            return r === void 0
                ? h(n, e)
                : t === void 0
                  ? r === void 0
                  : ae(r, t);
        }
    );
}
function ce(e) {
    if (e == null) return O;
    switch (typeof e) {
        case `function`:
            return e;
        case `object`:
            return Array.isArray(e) && e.length === 2 ? se(e[0], e[1]) : oe(e);
        default:
            return k(e);
    }
}
function le(e) {
    let t = Object.keys(e),
        n = Array(t.length);
    for (let r = 0; r < t.length; r++) n[r] = e[t[r]];
    return n;
}
function ue(e) {
    return e === 0 ? 0 : e;
}
function de(e) {
    return f(e) ? NaN : Number(e);
}
function fe(e) {
    return e
        ? ((e = de(e)),
          e === 1 / 0 || e === -1 / 0
              ? (e < 0 ? -1 : 1) * Number.MAX_VALUE
              : e === e
                ? e
                : 0)
        : e === 0
          ? e
          : 0;
}
function pe(e, t, n) {
    return a(n) &&
        ((typeof t == `number` && l(n) && u(t) && t < n.length) ||
            (typeof t == `string` && t in n))
        ? c(n[t], e)
        : !1;
}
function me(e) {
    return typeof e == `symbol`
        ? 1
        : e === null
          ? 2
          : e === void 0
            ? 3
            : e === e
              ? 0
              : 4;
}
var he = (e, t, n) => {
    if (e !== t) {
        let r = me(e),
            i = me(t);
        if (r === i && r === 0) {
            if (e < t) return n === `desc` ? 1 : -1;
            if (e > t) return n === `desc` ? -1 : 1;
        }
        return n === `desc` ? i - r : r - i;
    }
    return 0;
};
function ge(e, t, n, r) {
    if (e == null) return [];
    ((n = r ? void 0 : n),
        Array.isArray(e) || (e = l(e) ? Array.from(e) : le(e)),
        Array.isArray(t) || (t = t == null ? [null] : [t]),
        t.length === 0 && (t = [null]),
        Array.isArray(n) || (n = n == null ? [] : [n]),
        (n = n.map((e) => String(e))));
    let i = (e, t) => {
            let n = e,
                r = 0;
            for (; r < t.length && n != null; ++r) n = n[t[r]];
            return r > 0 && r === t.length ? n : void 0;
        },
        a = (e, t) => {
            if (e == null) return t;
            if (t != null)
                return typeof e == `object` && `key` in e
                    ? _(t, e.key)
                        ? t[e.key]
                        : i(t, e.path)
                    : typeof e == `function`
                      ? e(t)
                      : Array.isArray(e)
                        ? i(t, e)
                        : t[e];
        },
        s = t.map(
            (e) => (
                Array.isArray(e) && e.length === 1 && (e = e[0]),
                e == null || typeof e == `function` || Array.isArray(e) || p(e)
                    ? e
                    : { key: e, path: o(e) }
            ),
        );
    return e
        .map((e) => ({ original: e, criteria: s.map((t) => a(t, e)) }))
        .slice()
        .sort((e, t) => {
            for (let r = 0; r < s.length; r++) {
                let i = he(e.criteria[r], t.criteria[r], n[r]);
                if (i !== 0) return i;
            }
            return 0;
        })
        .map((e) => e.original);
}
function _e(e, ...t) {
    let n = t.length;
    return (
        n > 1 && pe(e, t[0], t[1])
            ? (t = [])
            : n > 2 && pe(t[0], t[1], t[2]) && (t = [t[0]]),
        ge(e, T(t), [`asc`])
    );
}
function ve(e, t = O) {
    return l(e) ? E(Array.from(e), D(ce(t), 1)).map(ue) : [];
}
function ye(e, t = 0, n = {}) {
    let { leading: r = !0, trailing: i = !0 } = n;
    return g(e, t, { leading: r, maxWait: t, trailing: i });
}
function be(e, t, n) {
    (n && typeof n != `number` && pe(e, t, n) && (t = n = void 0),
        (e = fe(e)),
        t === void 0 ? ((t = e), (e = 0)) : (t = fe(t)),
        (n = n === void 0 ? (e < t ? 1 : -1) : fe(n)));
    let r = Math.max(Math.ceil((t - e) / (n || 1)), 0),
        i = Array(r);
    for (let t = 0; t < r; t++) ((i[t] = e), (e += n));
    return i;
}
var j = t(y()),
    xe = t(x()),
    Se = w(),
    Ce =
        `dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture`.split(
            `.`,
        );
function we(e) {
    return typeof e == `string` && Ce.includes(e);
}
var Te = new Set(
    `aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle`.split(
        `.`,
    ),
);
function Ee(e) {
    return typeof e == `string` && Te.has(e);
}
function De(e) {
    return typeof e == `string` && e.startsWith(`data-`);
}
function Oe(e) {
    if (typeof e != `object` || !e) return {};
    var t = {};
    for (var n in e)
        Object.prototype.hasOwnProperty.call(e, n) &&
            (Ee(n) || De(n)) &&
            (t[n] = e[n]);
    return t;
}
function ke(e) {
    if (e == null) return null;
    if (
        (0, j.isValidElement)(e) &&
        typeof e.props == `object` &&
        e.props !== null
    ) {
        var t = e.props;
        return Oe(t);
    }
    return typeof e == `object` && !Array.isArray(e) ? Oe(e) : null;
}
function Ae(e) {
    var t = {};
    for (var n in e)
        Object.prototype.hasOwnProperty.call(e, n) &&
            (Ee(n) || De(n) || we(n)) &&
            (t[n] = e[n]);
    return t;
}
function je(e) {
    return e == null
        ? null
        : (0, j.isValidElement)(e)
          ? Ae(e.props)
          : typeof e == `object` && !Array.isArray(e)
            ? Ae(e)
            : null;
}
var Me = [
    `children`,
    `width`,
    `height`,
    `viewBox`,
    `className`,
    `style`,
    `title`,
    `desc`,
];
function Ne() {
    return (
        (Ne = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Ne.apply(null, arguments)
    );
}
function Pe(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Fe(e, t);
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
function Fe(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var Ie = (0, j.forwardRef)((e, t) => {
        var {
                children: n,
                width: r,
                height: i,
                viewBox: a,
                className: o,
                style: s,
                title: c,
                desc: l,
            } = e,
            u = Pe(e, Me),
            d = a || { width: r, height: i, x: 0, y: 0 },
            f = S(`recharts-surface`, o);
        return j.createElement(
            `svg`,
            Ne({}, Ae(u), {
                className: f,
                width: r,
                height: i,
                style: s,
                viewBox: `${d.x} ${d.y} ${d.width} ${d.height}`,
                ref: t,
            }),
            j.createElement(`title`, null, c),
            j.createElement(`desc`, null, l),
            n,
        );
    }),
    Le = [`children`, `className`];
function Re() {
    return (
        (Re = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Re.apply(null, arguments)
    );
}
function ze(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Be(e, t);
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
function Be(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var Ve = j.forwardRef((e, t) => {
        var { children: n, className: r } = e,
            i = ze(e, Le),
            a = S(`recharts-layer`, r);
        return j.createElement(`g`, Re({ className: a }, Ae(i), { ref: t }), n);
    }),
    He = (0, j.createContext)(null),
    Ue = Math.PI,
    We = 2 * Ue,
    Ge = 1e-6,
    Ke = We - Ge;
function qe(e) {
    this._ += e[0];
    for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function Je(e) {
    let t = Math.floor(e);
    if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
    if (t > 15) return qe;
    let n = 10 ** t;
    return function (e) {
        this._ += e[0];
        for (let t = 1, r = e.length; t < r; ++t)
            this._ += Math.round(arguments[t] * n) / n + e[t];
    };
}
function Ye(e, t, n, r) {
    return e === n && t === r;
}
function Xe(e) {
    let t = Math.floor(e);
    if (!(t <= 15)) return Ye;
    let n = 10 ** t,
        r = function (e) {
            return Math.round(e * n);
        };
    return function (e, t, n, i) {
        return r(e) === r(n) && r(t) === r(i);
    };
}
var Ze = class {
    constructor(e) {
        ((this._x0 = this._y0 = this._x1 = this._y1 = null),
            (this._ = ``),
            (this._append = e == null ? qe : Je(e)),
            (this._equal = e == null ? Ye : Xe(e)));
    }
    moveTo(e, t) {
        this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}`;
    }
    closePath() {
        this._x1 !== null &&
            ((this._x1 = this._x0), (this._y1 = this._y0), this._append`Z`);
    }
    lineTo(e, t) {
        this._append`L${(this._x1 = +e)},${(this._y1 = +t)}`;
    }
    quadraticCurveTo(e, t, n, r) {
        this._append`Q${+e},${+t},${(this._x1 = +n)},${(this._y1 = +r)}`;
    }
    bezierCurveTo(e, t, n, r, i, a) {
        this._append`C${+e},${+t},${+n},${+r},${(this._x1 = +i)},${(this._y1 = +a)}`;
    }
    arcTo(e, t, n, r, i) {
        if (((e = +e), (t = +t), (n = +n), (r = +r), (i = +i), i < 0))
            throw Error(`negative radius: ${i}`);
        let a = this._x1,
            o = this._y1,
            s = n - e,
            c = r - t,
            l = a - e,
            u = o - t,
            d = l * l + u * u;
        if (this._x1 === null)
            this._append`M${(this._x1 = e)},${(this._y1 = t)}`;
        else if (d > Ge) {
            if (!(Math.abs(u * s - c * l) > Ge) || !i)
                this._append`L${(this._x1 = e)},${(this._y1 = t)}`;
            else {
                let f = n - a,
                    p = r - o,
                    m = s * s + c * c,
                    h = f * f + p * p,
                    g = Math.sqrt(m),
                    _ = Math.sqrt(d),
                    v =
                        i *
                        Math.tan(
                            (Ue - Math.acos((m + d - h) / (2 * g * _))) / 2,
                        ),
                    y = v / _,
                    b = v / g;
                (Math.abs(y - 1) > Ge &&
                    this._append`L${e + y * l},${t + y * u}`,
                    this._append`A${i},${i},0,0,${+(u * f > l * p)},${(this._x1 = e + b * s)},${(this._y1 = t + b * c)}`);
            }
        }
    }
    arc(e, t, n, r, i, a) {
        if (((e = +e), (t = +t), (n = +n), (a = !!a), n < 0))
            throw Error(`negative radius: ${n}`);
        let o = n * Math.cos(r),
            s = n * Math.sin(r),
            c = e + o,
            l = t + s,
            u = 1 ^ a,
            d = a ? r - i : i - r;
        if (
            (this._x1 === null
                ? this._append`M${c},${l}`
                : (Math.abs(this._x1 - c) > Ge ||
                      Math.abs(this._y1 - l) > Ge) &&
                  this._append`L${c},${l}`,
            n)
        ) {
            if ((d < 0 && (d = (d % We) + We), d > Ke))
                this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${(this._x1 = c)},${(this._y1 = l)}`;
            else if (d > Ge) {
                let a = e + n * Math.cos(i),
                    o = t + n * Math.sin(i);
                if (d >= Ue && this._equal(c, l, a, o)) {
                    d /= 2;
                    let i = r + d;
                    this._append`A${n},${n},0,${+(d >= Ue)},${u},${e + n * Math.cos(i)},${t + n * Math.sin(i)}`;
                }
                this._append`A${n},${n},0,${+(d >= Ue)},${u},${(this._x1 = a)},${(this._y1 = o)}`;
            }
        }
    }
    rect(e, t, n, r) {
        this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}h${(n = +n)}v${+r}h${-n}Z`;
    }
    toString() {
        return this._;
    }
};
Ze.prototype;
function M(e) {
    return function () {
        return e;
    };
}
var Qe = Math.cos,
    $e = Math.sin,
    et = Math.sqrt,
    tt = 1e-12,
    nt = Math.PI;
nt / 2;
var rt = 2 * nt;
function it(e) {
    let t = 3;
    return (
        (e.digits = function (n) {
            if (!arguments.length) return t;
            if (n == null) t = null;
            else {
                let e = Math.floor(n);
                if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`);
                t = e;
            }
            return e;
        }),
        () => new Ze(t)
    );
}
Array.prototype.slice;
function at(e) {
    return typeof e == `object` && `length` in e ? e : Array.from(e);
}
function ot(e) {
    this._context = e;
}
ot.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        this._point = 0;
    },
    lineEnd: function () {
        ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1),
                    this._line
                        ? this._context.lineTo(e, t)
                        : this._context.moveTo(e, t));
                break;
            case 1:
                this._point = 2;
            default:
                this._context.lineTo(e, t);
        }
    },
};
function st(e) {
    return new ot(e);
}
function ct(e) {
    return e[0];
}
function lt(e) {
    return e[1];
}
function ut(e, t) {
    var n = M(!0),
        r = null,
        i = st,
        a = null,
        o = it(s);
    ((e = typeof e == `function` ? e : e === void 0 ? ct : M(e)),
        (t = typeof t == `function` ? t : t === void 0 ? lt : M(t)));
    function s(s) {
        var c,
            l = (s = at(s)).length,
            u,
            d = !1,
            f;
        for (r ?? (a = i((f = o()))), c = 0; c <= l; ++c)
            (!(c < l && n((u = s[c]), c, s)) === d &&
                ((d = !d) ? a.lineStart() : a.lineEnd()),
                d && a.point(+e(u, c, s), +t(u, c, s)));
        if (f) return ((a = null), f + `` || null);
    }
    return (
        (s.x = function (t) {
            return arguments.length
                ? ((e = typeof t == `function` ? t : M(+t)), s)
                : e;
        }),
        (s.y = function (e) {
            return arguments.length
                ? ((t = typeof e == `function` ? e : M(+e)), s)
                : t;
        }),
        (s.defined = function (e) {
            return arguments.length
                ? ((n = typeof e == `function` ? e : M(!!e)), s)
                : n;
        }),
        (s.curve = function (e) {
            return arguments.length ? ((i = e), r != null && (a = i(r)), s) : i;
        }),
        (s.context = function (e) {
            return arguments.length
                ? (e == null ? (r = a = null) : (a = i((r = e))), s)
                : r;
        }),
        s
    );
}
function dt(e, t, n) {
    var r = null,
        i = M(!0),
        a = null,
        o = st,
        s = null,
        c = it(l);
    ((e = typeof e == `function` ? e : e === void 0 ? ct : M(+e)),
        (t = typeof t == `function` ? t : M(t === void 0 ? 0 : +t)),
        (n = typeof n == `function` ? n : n === void 0 ? lt : M(+n)));
    function l(l) {
        var u,
            d,
            f,
            p = (l = at(l)).length,
            m,
            h = !1,
            g,
            _ = Array(p),
            v = Array(p);
        for (a ?? (s = o((g = c()))), u = 0; u <= p; ++u) {
            if (!(u < p && i((m = l[u]), u, l)) === h) {
                if ((h = !h)) ((d = u), s.areaStart(), s.lineStart());
                else {
                    for (s.lineEnd(), s.lineStart(), f = u - 1; f >= d; --f)
                        s.point(_[f], v[f]);
                    (s.lineEnd(), s.areaEnd());
                }
            }
            h &&
                ((_[u] = +e(m, u, l)),
                (v[u] = +t(m, u, l)),
                s.point(r ? +r(m, u, l) : _[u], n ? +n(m, u, l) : v[u]));
        }
        if (g) return ((s = null), g + `` || null);
    }
    function u() {
        return ut().defined(i).curve(o).context(a);
    }
    return (
        (l.x = function (t) {
            return arguments.length
                ? ((e = typeof t == `function` ? t : M(+t)), (r = null), l)
                : e;
        }),
        (l.x0 = function (t) {
            return arguments.length
                ? ((e = typeof t == `function` ? t : M(+t)), l)
                : e;
        }),
        (l.x1 = function (e) {
            return arguments.length
                ? ((r = e == null ? null : typeof e == `function` ? e : M(+e)),
                  l)
                : r;
        }),
        (l.y = function (e) {
            return arguments.length
                ? ((t = typeof e == `function` ? e : M(+e)), (n = null), l)
                : t;
        }),
        (l.y0 = function (e) {
            return arguments.length
                ? ((t = typeof e == `function` ? e : M(+e)), l)
                : t;
        }),
        (l.y1 = function (e) {
            return arguments.length
                ? ((n = e == null ? null : typeof e == `function` ? e : M(+e)),
                  l)
                : n;
        }),
        (l.lineX0 = l.lineY0 =
            function () {
                return u().x(e).y(t);
            }),
        (l.lineY1 = function () {
            return u().x(e).y(n);
        }),
        (l.lineX1 = function () {
            return u().x(r).y(t);
        }),
        (l.defined = function (e) {
            return arguments.length
                ? ((i = typeof e == `function` ? e : M(!!e)), l)
                : i;
        }),
        (l.curve = function (e) {
            return arguments.length ? ((o = e), a != null && (s = o(a)), l) : o;
        }),
        (l.context = function (e) {
            return arguments.length
                ? (e == null ? (a = s = null) : (s = o((a = e))), l)
                : a;
        }),
        l
    );
}
pt(st);
function ft(e) {
    this._curve = e;
}
ft.prototype = {
    areaStart: function () {
        this._curve.areaStart();
    },
    areaEnd: function () {
        this._curve.areaEnd();
    },
    lineStart: function () {
        this._curve.lineStart();
    },
    lineEnd: function () {
        this._curve.lineEnd();
    },
    point: function (e, t) {
        this._curve.point(t * Math.sin(e), t * -Math.cos(e));
    },
};
function pt(e) {
    function t(t) {
        return new ft(e(t));
    }
    return ((t._curve = e), t);
}
var mt = class {
    constructor(e, t) {
        ((this._context = e), (this._x = t));
    }
    areaStart() {
        this._line = 0;
    }
    areaEnd() {
        this._line = NaN;
    }
    lineStart() {
        this._point = 0;
    }
    lineEnd() {
        ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    }
    point(e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1),
                    this._line
                        ? this._context.lineTo(e, t)
                        : this._context.moveTo(e, t));
                break;
            case 1:
                this._point = 2;
            default:
                this._x
                    ? this._context.bezierCurveTo(
                          (this._x0 = (this._x0 + e) / 2),
                          this._y0,
                          this._x0,
                          t,
                          e,
                          t,
                      )
                    : this._context.bezierCurveTo(
                          this._x0,
                          (this._y0 = (this._y0 + t) / 2),
                          e,
                          this._y0,
                          e,
                          t,
                      );
        }
        ((this._x0 = e), (this._y0 = t));
    }
};
function ht(e) {
    return new mt(e, !0);
}
function gt(e) {
    return new mt(e, !1);
}
et(3);
var _t = {
        draw(e, t) {
            let n = et(t / nt);
            (e.moveTo(n, 0), e.arc(0, 0, n, 0, rt));
        },
    },
    vt = {
        draw(e, t) {
            let n = et(t / 5) / 2;
            (e.moveTo(-3 * n, -n),
                e.lineTo(-n, -n),
                e.lineTo(-n, -3 * n),
                e.lineTo(n, -3 * n),
                e.lineTo(n, -n),
                e.lineTo(3 * n, -n),
                e.lineTo(3 * n, n),
                e.lineTo(n, n),
                e.lineTo(n, 3 * n),
                e.lineTo(-n, 3 * n),
                e.lineTo(-n, n),
                e.lineTo(-3 * n, n),
                e.closePath());
        },
    },
    yt = et(1 / 3),
    bt = yt * 2,
    xt = {
        draw(e, t) {
            let n = et(t / bt),
                r = n * yt;
            (e.moveTo(0, -n),
                e.lineTo(r, 0),
                e.lineTo(0, n),
                e.lineTo(-r, 0),
                e.closePath());
        },
    },
    St = {
        draw(e, t) {
            let n = et(t),
                r = -n / 2;
            e.rect(r, r, n, n);
        },
    },
    Ct = 0.8908130915292852,
    wt = $e(nt / 10) / $e((7 * nt) / 10),
    Tt = $e(rt / 10) * wt,
    Et = -Qe(rt / 10) * wt,
    Dt = {
        draw(e, t) {
            let n = et(t * Ct),
                r = Tt * n,
                i = Et * n;
            (e.moveTo(0, -n), e.lineTo(r, i));
            for (let t = 1; t < 5; ++t) {
                let a = (rt * t) / 5,
                    o = Qe(a),
                    s = $e(a);
                (e.lineTo(s * n, -o * n),
                    e.lineTo(o * r - s * i, s * r + o * i));
            }
            e.closePath();
        },
    },
    Ot = et(3),
    kt = {
        draw(e, t) {
            let n = -et(t / (Ot * 3));
            (e.moveTo(0, n * 2),
                e.lineTo(-Ot * n, -n),
                e.lineTo(Ot * n, -n),
                e.closePath());
        },
    };
et(3);
var At = -0.5,
    jt = et(3) / 2,
    Mt = 1 / et(12),
    Nt = (Mt / 2 + 1) * 3,
    Pt = {
        draw(e, t) {
            let n = et(t / Nt),
                r = n / 2,
                i = n * Mt,
                a = r,
                o = n * Mt + n,
                s = -a,
                c = o;
            (e.moveTo(r, i),
                e.lineTo(a, o),
                e.lineTo(s, c),
                e.lineTo(At * r - jt * i, jt * r + At * i),
                e.lineTo(At * a - jt * o, jt * a + At * o),
                e.lineTo(At * s - jt * c, jt * s + At * c),
                e.lineTo(At * r + jt * i, At * i - jt * r),
                e.lineTo(At * a + jt * o, At * o - jt * a),
                e.lineTo(At * s + jt * c, At * c - jt * s),
                e.closePath());
        },
    };
function Ft(e, t) {
    let n = null,
        r = it(i);
    ((e = typeof e == `function` ? e : M(e || _t)),
        (t = typeof t == `function` ? t : M(t === void 0 ? 64 : +t)));
    function i() {
        let i;
        if (
            ((n ||= i = r()),
            e.apply(this, arguments).draw(n, +t.apply(this, arguments)),
            i)
        )
            return ((n = null), i + `` || null);
    }
    return (
        (i.type = function (t) {
            return arguments.length
                ? ((e = typeof t == `function` ? t : M(t)), i)
                : e;
        }),
        (i.size = function (e) {
            return arguments.length
                ? ((t = typeof e == `function` ? e : M(+e)), i)
                : t;
        }),
        (i.context = function (e) {
            return arguments.length ? ((n = e ?? null), i) : n;
        }),
        i
    );
}
function It() {}
function Lt(e, t, n) {
    e._context.bezierCurveTo(
        (2 * e._x0 + e._x1) / 3,
        (2 * e._y0 + e._y1) / 3,
        (e._x0 + 2 * e._x1) / 3,
        (e._y0 + 2 * e._y1) / 3,
        (e._x0 + 4 * e._x1 + t) / 6,
        (e._y0 + 4 * e._y1 + n) / 6,
    );
}
function Rt(e) {
    this._context = e;
}
Rt.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 3:
                Lt(this, this._x1, this._y1);
            case 2:
                this._context.lineTo(this._x1, this._y1);
        }
        ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1),
                    this._line
                        ? this._context.lineTo(e, t)
                        : this._context.moveTo(e, t));
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                ((this._point = 3),
                    this._context.lineTo(
                        (5 * this._x0 + this._x1) / 6,
                        (5 * this._y0 + this._y1) / 6,
                    ));
            default:
                Lt(this, e, t);
        }
        ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t));
    },
};
function zt(e) {
    return new Rt(e);
}
function Bt(e) {
    this._context = e;
}
Bt.prototype = {
    areaStart: It,
    areaEnd: It,
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._x3 =
            this._x4 =
            this._y0 =
            this._y1 =
            this._y2 =
            this._y3 =
            this._y4 =
                NaN),
            (this._point = 0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 1:
                (this._context.moveTo(this._x2, this._y2),
                    this._context.closePath());
                break;
            case 2:
                (this._context.moveTo(
                    (this._x2 + 2 * this._x3) / 3,
                    (this._y2 + 2 * this._y3) / 3,
                ),
                    this._context.lineTo(
                        (this._x3 + 2 * this._x2) / 3,
                        (this._y3 + 2 * this._y2) / 3,
                    ),
                    this._context.closePath());
                break;
            case 3:
                (this.point(this._x2, this._y2),
                    this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4));
        }
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1), (this._x2 = e), (this._y2 = t));
                break;
            case 1:
                ((this._point = 2), (this._x3 = e), (this._y3 = t));
                break;
            case 2:
                ((this._point = 3),
                    (this._x4 = e),
                    (this._y4 = t),
                    this._context.moveTo(
                        (this._x0 + 4 * this._x1 + e) / 6,
                        (this._y0 + 4 * this._y1 + t) / 6,
                    ));
                break;
            default:
                Lt(this, e, t);
        }
        ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t));
    },
};
function Vt(e) {
    return new Bt(e);
}
function Ht(e) {
    this._context = e;
}
Ht.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
    },
    lineEnd: function () {
        ((this._line || (this._line !== 0 && this._point === 3)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                var n = (this._x0 + 4 * this._x1 + e) / 6,
                    r = (this._y0 + 4 * this._y1 + t) / 6;
                this._line
                    ? this._context.lineTo(n, r)
                    : this._context.moveTo(n, r);
                break;
            case 3:
                this._point = 4;
            default:
                Lt(this, e, t);
        }
        ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t));
    },
};
function Ut(e) {
    return new Ht(e);
}
function Wt(e, t) {
    ((this._basis = new Rt(e)), (this._beta = t));
}
((Wt.prototype = {
    lineStart: function () {
        ((this._x = []), (this._y = []), this._basis.lineStart());
    },
    lineEnd: function () {
        var e = this._x,
            t = this._y,
            n = e.length - 1;
        if (n > 0)
            for (
                var r = e[0], i = t[0], a = e[n] - r, o = t[n] - i, s = -1, c;
                ++s <= n;
            )
                ((c = s / n),
                    this._basis.point(
                        this._beta * e[s] + (1 - this._beta) * (r + c * a),
                        this._beta * t[s] + (1 - this._beta) * (i + c * o),
                    ));
        ((this._x = this._y = null), this._basis.lineEnd());
    },
    point: function (e, t) {
        (this._x.push(+e), this._y.push(+t));
    },
}),
    (function e(t) {
        function n(e) {
            return t === 1 ? new Rt(e) : new Wt(e, t);
        }
        return (
            (n.beta = function (t) {
                return e(+t);
            }),
            n
        );
    })(0.85));
function Gt(e, t, n) {
    e._context.bezierCurveTo(
        e._x1 + e._k * (e._x2 - e._x0),
        e._y1 + e._k * (e._y2 - e._y0),
        e._x2 + e._k * (e._x1 - t),
        e._y2 + e._k * (e._y1 - n),
        e._x2,
        e._y2,
    );
}
function Kt(e, t) {
    ((this._context = e), (this._k = (1 - t) / 6));
}
((Kt.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
                NaN),
            (this._point = 0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                Gt(this, this._x1, this._y1);
        }
        ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1),
                    this._line
                        ? this._context.lineTo(e, t)
                        : this._context.moveTo(e, t));
                break;
            case 1:
                ((this._point = 2), (this._x1 = e), (this._y1 = t));
                break;
            case 2:
                this._point = 3;
            default:
                Gt(this, e, t);
        }
        ((this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
    },
}),
    (function e(t) {
        function n(e) {
            return new Kt(e, t);
        }
        return (
            (n.tension = function (t) {
                return e(+t);
            }),
            n
        );
    })(0));
function qt(e, t) {
    ((this._context = e), (this._k = (1 - t) / 6));
}
((qt.prototype = {
    areaStart: It,
    areaEnd: It,
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._x3 =
            this._x4 =
            this._x5 =
            this._y0 =
            this._y1 =
            this._y2 =
            this._y3 =
            this._y4 =
            this._y5 =
                NaN),
            (this._point = 0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 1:
                (this._context.moveTo(this._x3, this._y3),
                    this._context.closePath());
                break;
            case 2:
                (this._context.lineTo(this._x3, this._y3),
                    this._context.closePath());
                break;
            case 3:
                (this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4),
                    this.point(this._x5, this._y5));
        }
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1), (this._x3 = e), (this._y3 = t));
                break;
            case 1:
                ((this._point = 2),
                    this._context.moveTo((this._x4 = e), (this._y4 = t)));
                break;
            case 2:
                ((this._point = 3), (this._x5 = e), (this._y5 = t));
                break;
            default:
                Gt(this, e, t);
        }
        ((this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
    },
}),
    (function e(t) {
        function n(e) {
            return new qt(e, t);
        }
        return (
            (n.tension = function (t) {
                return e(+t);
            }),
            n
        );
    })(0));
function Jt(e, t) {
    ((this._context = e), (this._k = (1 - t) / 6));
}
((Jt.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
                NaN),
            (this._point = 0));
    },
    lineEnd: function () {
        ((this._line || (this._line !== 0 && this._point === 3)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                ((this._point = 3),
                    this._line
                        ? this._context.lineTo(this._x2, this._y2)
                        : this._context.moveTo(this._x2, this._y2));
                break;
            case 3:
                this._point = 4;
            default:
                Gt(this, e, t);
        }
        ((this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
    },
}),
    (function e(t) {
        function n(e) {
            return new Jt(e, t);
        }
        return (
            (n.tension = function (t) {
                return e(+t);
            }),
            n
        );
    })(0));
function Yt(e, t, n) {
    var r = e._x1,
        i = e._y1,
        a = e._x2,
        o = e._y2;
    if (e._l01_a > tt) {
        var s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a,
            c = 3 * e._l01_a * (e._l01_a + e._l12_a);
        ((r = (r * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / c),
            (i = (i * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / c));
    }
    if (e._l23_a > tt) {
        var l = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a,
            u = 3 * e._l23_a * (e._l23_a + e._l12_a);
        ((a = (a * l + e._x1 * e._l23_2a - t * e._l12_2a) / u),
            (o = (o * l + e._y1 * e._l23_2a - n * e._l12_2a) / u));
    }
    e._context.bezierCurveTo(r, i, a, o, e._x2, e._y2);
}
function Xt(e, t) {
    ((this._context = e), (this._alpha = t));
}
((Xt.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
                NaN),
            (this._l01_a =
                this._l12_a =
                this._l23_a =
                this._l01_2a =
                this._l12_2a =
                this._l23_2a =
                this._point =
                    0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                this.point(this._x2, this._y2);
        }
        ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        if (((e = +e), (t = +t), this._point)) {
            var n = this._x2 - e,
                r = this._y2 - t;
            this._l23_a = Math.sqrt(
                (this._l23_2a = (n * n + r * r) ** +this._alpha),
            );
        }
        switch (this._point) {
            case 0:
                ((this._point = 1),
                    this._line
                        ? this._context.lineTo(e, t)
                        : this._context.moveTo(e, t));
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
            default:
                Yt(this, e, t);
        }
        ((this._l01_a = this._l12_a),
            (this._l12_a = this._l23_a),
            (this._l01_2a = this._l12_2a),
            (this._l12_2a = this._l23_2a),
            (this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
    },
}),
    (function e(t) {
        function n(e) {
            return t ? new Xt(e, t) : new Kt(e, 0);
        }
        return (
            (n.alpha = function (t) {
                return e(+t);
            }),
            n
        );
    })(0.5));
function Zt(e, t) {
    ((this._context = e), (this._alpha = t));
}
((Zt.prototype = {
    areaStart: It,
    areaEnd: It,
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._x3 =
            this._x4 =
            this._x5 =
            this._y0 =
            this._y1 =
            this._y2 =
            this._y3 =
            this._y4 =
            this._y5 =
                NaN),
            (this._l01_a =
                this._l12_a =
                this._l23_a =
                this._l01_2a =
                this._l12_2a =
                this._l23_2a =
                this._point =
                    0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 1:
                (this._context.moveTo(this._x3, this._y3),
                    this._context.closePath());
                break;
            case 2:
                (this._context.lineTo(this._x3, this._y3),
                    this._context.closePath());
                break;
            case 3:
                (this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4),
                    this.point(this._x5, this._y5));
        }
    },
    point: function (e, t) {
        if (((e = +e), (t = +t), this._point)) {
            var n = this._x2 - e,
                r = this._y2 - t;
            this._l23_a = Math.sqrt(
                (this._l23_2a = (n * n + r * r) ** +this._alpha),
            );
        }
        switch (this._point) {
            case 0:
                ((this._point = 1), (this._x3 = e), (this._y3 = t));
                break;
            case 1:
                ((this._point = 2),
                    this._context.moveTo((this._x4 = e), (this._y4 = t)));
                break;
            case 2:
                ((this._point = 3), (this._x5 = e), (this._y5 = t));
                break;
            default:
                Yt(this, e, t);
        }
        ((this._l01_a = this._l12_a),
            (this._l12_a = this._l23_a),
            (this._l01_2a = this._l12_2a),
            (this._l12_2a = this._l23_2a),
            (this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
    },
}),
    (function e(t) {
        function n(e) {
            return t ? new Zt(e, t) : new qt(e, 0);
        }
        return (
            (n.alpha = function (t) {
                return e(+t);
            }),
            n
        );
    })(0.5));
function Qt(e, t) {
    ((this._context = e), (this._alpha = t));
}
((Qt.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
                NaN),
            (this._l01_a =
                this._l12_a =
                this._l23_a =
                this._l01_2a =
                this._l12_2a =
                this._l23_2a =
                this._point =
                    0));
    },
    lineEnd: function () {
        ((this._line || (this._line !== 0 && this._point === 3)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        if (((e = +e), (t = +t), this._point)) {
            var n = this._x2 - e,
                r = this._y2 - t;
            this._l23_a = Math.sqrt(
                (this._l23_2a = (n * n + r * r) ** +this._alpha),
            );
        }
        switch (this._point) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                ((this._point = 3),
                    this._line
                        ? this._context.lineTo(this._x2, this._y2)
                        : this._context.moveTo(this._x2, this._y2));
                break;
            case 3:
                this._point = 4;
            default:
                Yt(this, e, t);
        }
        ((this._l01_a = this._l12_a),
            (this._l12_a = this._l23_a),
            (this._l01_2a = this._l12_2a),
            (this._l12_2a = this._l23_2a),
            (this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
    },
}),
    (function e(t) {
        function n(e) {
            return t ? new Qt(e, t) : new Jt(e, 0);
        }
        return (
            (n.alpha = function (t) {
                return e(+t);
            }),
            n
        );
    })(0.5));
function $t(e) {
    this._context = e;
}
$t.prototype = {
    areaStart: It,
    areaEnd: It,
    lineStart: function () {
        this._point = 0;
    },
    lineEnd: function () {
        this._point && this._context.closePath();
    },
    point: function (e, t) {
        ((e = +e),
            (t = +t),
            this._point
                ? this._context.lineTo(e, t)
                : ((this._point = 1), this._context.moveTo(e, t)));
    },
};
function en(e) {
    return new $t(e);
}
function tn(e) {
    return e < 0 ? -1 : 1;
}
function nn(e, t, n) {
    var r = e._x1 - e._x0,
        i = t - e._x1,
        a = (e._y1 - e._y0) / (r || (i < 0 && -0)),
        o = (n - e._y1) / (i || (r < 0 && -0)),
        s = (a * i + o * r) / (r + i);
    return (
        (tn(a) + tn(o)) *
            Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(s)) || 0
    );
}
function rn(e, t) {
    var n = e._x1 - e._x0;
    return n ? ((3 * (e._y1 - e._y0)) / n - t) / 2 : t;
}
function an(e, t, n) {
    var r = e._x0,
        i = e._y0,
        a = e._x1,
        o = e._y1,
        s = (a - r) / 3;
    e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function on(e) {
    this._context = e;
}
on.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN),
            (this._point = 0));
    },
    lineEnd: function () {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break;
            case 3:
                an(this, this._t0, rn(this, this._t0));
        }
        ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
    },
    point: function (e, t) {
        var n = NaN;
        if (((e = +e), (t = +t), e !== this._x1 || t !== this._y1)) {
            switch (this._point) {
                case 0:
                    ((this._point = 1),
                        this._line
                            ? this._context.lineTo(e, t)
                            : this._context.moveTo(e, t));
                    break;
                case 1:
                    this._point = 2;
                    break;
                case 2:
                    ((this._point = 3),
                        an(this, rn(this, (n = nn(this, e, t))), n));
                    break;
                default:
                    an(this, this._t0, (n = nn(this, e, t)));
            }
            ((this._x0 = this._x1),
                (this._x1 = e),
                (this._y0 = this._y1),
                (this._y1 = t),
                (this._t0 = n));
        }
    },
};
function sn(e) {
    this._context = new cn(e);
}
(sn.prototype = Object.create(on.prototype)).point = function (e, t) {
    on.prototype.point.call(this, t, e);
};
function cn(e) {
    this._context = e;
}
cn.prototype = {
    moveTo: function (e, t) {
        this._context.moveTo(t, e);
    },
    closePath: function () {
        this._context.closePath();
    },
    lineTo: function (e, t) {
        this._context.lineTo(t, e);
    },
    bezierCurveTo: function (e, t, n, r, i, a) {
        this._context.bezierCurveTo(t, e, r, n, a, i);
    },
};
function ln(e) {
    return new on(e);
}
function un(e) {
    return new sn(e);
}
function dn(e) {
    this._context = e;
}
dn.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x = []), (this._y = []));
    },
    lineEnd: function () {
        var e = this._x,
            t = this._y,
            n = e.length;
        if (n) {
            if (
                (this._line
                    ? this._context.lineTo(e[0], t[0])
                    : this._context.moveTo(e[0], t[0]),
                n === 2)
            )
                this._context.lineTo(e[1], t[1]);
            else
                for (var r = fn(e), i = fn(t), a = 0, o = 1; o < n; ++a, ++o)
                    this._context.bezierCurveTo(
                        r[0][a],
                        i[0][a],
                        r[1][a],
                        i[1][a],
                        e[o],
                        t[o],
                    );
        }
        ((this._line || (this._line !== 0 && n === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line),
            (this._x = this._y = null));
    },
    point: function (e, t) {
        (this._x.push(+e), this._y.push(+t));
    },
};
function fn(e) {
    var t,
        n = e.length - 1,
        r,
        i = Array(n),
        a = Array(n),
        o = Array(n);
    for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t)
        ((i[t] = 1), (a[t] = 4), (o[t] = 4 * e[t] + 2 * e[t + 1]));
    for (
        i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1;
        t < n;
        ++t
    )
        ((r = i[t] / a[t - 1]), (a[t] -= r), (o[t] -= r * o[t - 1]));
    for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t)
        i[t] = (o[t] - i[t + 1]) / a[t];
    for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t)
        a[t] = 2 * e[t + 1] - i[t + 1];
    return [i, a];
}
function pn(e) {
    return new dn(e);
}
function mn(e, t) {
    ((this._context = e), (this._t = t));
}
mn.prototype = {
    areaStart: function () {
        this._line = 0;
    },
    areaEnd: function () {
        this._line = NaN;
    },
    lineStart: function () {
        ((this._x = this._y = NaN), (this._point = 0));
    },
    lineEnd: function () {
        (0 < this._t &&
            this._t < 1 &&
            this._point === 2 &&
            this._context.lineTo(this._x, this._y),
            (this._line || (this._line !== 0 && this._point === 1)) &&
                this._context.closePath(),
            this._line >= 0 &&
                ((this._t = 1 - this._t), (this._line = 1 - this._line)));
    },
    point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
            case 0:
                ((this._point = 1),
                    this._line
                        ? this._context.lineTo(e, t)
                        : this._context.moveTo(e, t));
                break;
            case 1:
                this._point = 2;
            default:
                if (this._t <= 0)
                    (this._context.lineTo(this._x, t),
                        this._context.lineTo(e, t));
                else {
                    var n = this._x * (1 - this._t) + e * this._t;
                    (this._context.lineTo(n, this._y),
                        this._context.lineTo(n, t));
                }
        }
        ((this._x = e), (this._y = t));
    },
};
function hn(e) {
    return new mn(e, 0.5);
}
function gn(e) {
    return new mn(e, 0);
}
function _n(e) {
    return new mn(e, 1);
}
function vn(e, t) {
    if ((o = e.length) > 1)
        for (var n = 1, r, i, a = e[t[0]], o, s = a.length; n < o; ++n)
            for (i = a, a = e[t[n]], r = 0; r < s; ++r)
                a[r][1] += a[r][0] = isNaN(i[r][1]) ? i[r][0] : i[r][1];
}
function yn(e) {
    for (var t = e.length, n = Array(t); --t >= 0;) n[t] = t;
    return n;
}
function bn(e, t) {
    return e[t];
}
function xn(e) {
    let t = [];
    return ((t.key = e), t);
}
function Sn() {
    var e = M([]),
        t = yn,
        n = vn,
        r = bn;
    function i(i) {
        var a = Array.from(e.apply(this, arguments), xn),
            o,
            s = a.length,
            c = -1,
            l;
        for (let e of i)
            for (o = 0, ++c; o < s; ++o)
                (a[o][c] = [0, +r(e, a[o].key, c, i)]).data = e;
        for (o = 0, l = at(t(a)); o < s; ++o) a[l[o]].index = o;
        return (n(a, l), a);
    }
    return (
        (i.keys = function (t) {
            return arguments.length
                ? ((e = typeof t == `function` ? t : M(Array.from(t))), i)
                : e;
        }),
        (i.value = function (e) {
            return arguments.length
                ? ((r = typeof e == `function` ? e : M(+e)), i)
                : r;
        }),
        (i.order = function (e) {
            return arguments.length
                ? ((t =
                      e == null
                          ? yn
                          : typeof e == `function`
                            ? e
                            : M(Array.from(e))),
                  i)
                : t;
        }),
        (i.offset = function (e) {
            return arguments.length ? ((n = e ?? vn), i) : n;
        }),
        i
    );
}
function Cn(e, t) {
    if ((r = e.length) > 0) {
        for (var n, r, i = 0, a = e[0].length, o; i < a; ++i) {
            for (o = n = 0; n < r; ++n) o += e[n][i][1] || 0;
            if (o) for (n = 0; n < r; ++n) e[n][i][1] /= o;
        }
        vn(e, t);
    }
}
function wn(e, t) {
    if ((i = e.length) > 0) {
        for (var n = 0, r = e[t[0]], i, a = r.length; n < a; ++n) {
            for (var o = 0, s = 0; o < i; ++o) s += e[o][n][1] || 0;
            r[n][1] += r[n][0] = -s / 2;
        }
        vn(e, t);
    }
}
function Tn(e, t) {
    if ((o = e.length) > 0 && (a = (i = e[t[0]]).length) > 0) {
        for (var n = 0, r = 1, i, a, o; r < a; ++r) {
            for (var s = 0, c = 0, l = 0; s < o; ++s) {
                for (
                    var u = e[t[s]],
                        d = u[r][1] || 0,
                        f = (d - (u[r - 1][1] || 0)) / 2,
                        p = 0;
                    p < s;
                    ++p
                ) {
                    var m = e[t[p]],
                        h = m[r][1] || 0,
                        g = m[r - 1][1] || 0;
                    f += h - g;
                }
                ((c += d), (l += f * d));
            }
            ((i[r - 1][1] += i[r - 1][0] = n), c && (n -= l / c));
        }
        ((i[r - 1][1] += i[r - 1][0] = n), vn(e, t));
    }
}
var En = 4;
function Dn(e) {
    var t =
            10 **
            (arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : En),
        n = Math.round(e * t) / t;
    return Object.is(n, -0) ? 0 : n;
}
function N(e) {
    var t = [...arguments].slice(1);
    return e.reduce((e, n, r) => {
        var i = t[r - 1];
        return typeof i == `string`
            ? e + i + n
            : i === void 0
              ? e + n
              : e + Dn(i) + n;
    }, ``);
}
var On = (e) => (e === 0 ? 0 : e > 0 ? 1 : -1),
    kn = (e) => typeof e == `number` && e != +e,
    An = (e) => typeof e == `string` && e.indexOf(`%`) === e.length - 1,
    P = (e) => (typeof e == `number` || e instanceof Number) && !kn(e),
    jn = (e) => P(e) || typeof e == `string`,
    Mn = 0,
    Nn = (e) => {
        var t = ++Mn;
        return `${e || ``}${t}`;
    },
    Pn = function (e, t) {
        var n =
                arguments.length > 2 && arguments[2] !== void 0
                    ? arguments[2]
                    : 0,
            r = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
        if (!P(e) && typeof e != `string`) return n;
        var i;
        if (An(e)) {
            if (t == null) return n;
            var a = e.indexOf(`%`);
            i = (t * parseFloat(e.slice(0, a))) / 100;
        } else i = +e;
        return (kn(i) && (i = n), r && t != null && i > t && (i = t), i);
    },
    Fn = (e) => {
        if (!Array.isArray(e)) return !1;
        for (var t = e.length, n = {}, r = 0; r < t; r++)
            if (!n[String(e[r])]) n[String(e[r])] = !0;
            else return !0;
        return !1;
    };
function In(e, t, n) {
    return P(e) && P(t) ? Dn(e + n * (t - e)) : t;
}
function Ln(e, t, n) {
    if (e && e.length)
        return e.find(
            (e) => e && (typeof t == `function` ? t(e) : d(e, t)) === n,
        );
}
var F = (e) => e == null,
    Rn = (e) => (F(e) ? e : `${e.charAt(0).toUpperCase()}${e.slice(1)}`);
function zn(e) {
    return e != null;
}
function Bn() {}
var Vn = (e) => `radius` in e && `startAngle` in e && `endAngle` in e,
    Hn = (e, t) => {
        if (!e || typeof e == `function` || typeof e == `boolean`) return null;
        var n = e;
        if (
            ((0, j.isValidElement)(e) && (n = e.props),
            typeof n != `object` && typeof n != `function`)
        )
            return null;
        var r = {};
        return (
            Object.keys(n).forEach((e) => {
                we(e) &&
                    typeof n[e] == `function` &&
                    (r[e] = t || ((t) => n[e](n, t)));
            }),
            r
        );
    },
    Un = (e, t, n) => (r) => (e(t, n, r), null),
    Wn = (e, t, n) => {
        if (e === null || (typeof e != `object` && typeof e != `function`))
            return null;
        var r = null;
        return (
            Object.keys(e).forEach((i) => {
                var a = e[i];
                we(i) &&
                    typeof a == `function` &&
                    ((r ||= {}), (r[i] = Un(a, t, n)));
            }),
            r
        );
    };
function Gn(e, t) {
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
function Kn(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Gn(Object(n), !0).forEach(function (t) {
                  qn(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Gn(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function qn(e, t, n) {
    return (
        (t = Jn(t)) in e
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
function Jn(e) {
    var t = Yn(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Yn(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Xn(e, t) {
    var n = Kn({}, e),
        r = t;
    return Object.keys(t).reduce(
        (e, t) => (e[t] === void 0 && r[t] !== void 0 && (e[t] = r[t]), e),
        n,
    );
}
function Zn(e, t, n) {
    return t === !0 ? ve(e, n) : typeof t == `function` ? ve(e, t) : e;
}
var Qn = (0, j.createContext)(null),
    $n = (e) => e,
    I = () => {
        var e = (0, j.useContext)(Qn);
        return e ? e.store.dispatch : $n;
    },
    er = () => {},
    tr = () => er,
    nr = (e, t) => e === t;
function L(e) {
    var t = (0, j.useContext)(Qn),
        n = (0, j.useMemo)(
            () =>
                t
                    ? (t) => {
                          if (t != null) return e(t);
                      }
                    : er,
            [t, e],
        );
    return (0, Se.useSyncExternalStoreWithSelector)(
        t ? t.subscription.addNestedSub : tr,
        t ? t.store.getState : er,
        t ? t.store.getState : er,
        n,
        nr,
    );
}
function rr(e, t = `expected a function, instead received ${typeof e}`) {
    if (typeof e != `function`) throw TypeError(t);
}
function ir(e, t = `expected an object, instead received ${typeof e}`) {
    if (typeof e != `object`) throw TypeError(t);
}
function ar(
    e,
    t = `expected all items to be functions, instead received the following types: `,
) {
    if (!e.every((e) => typeof e == `function`)) {
        let n = e
            .map((e) =>
                typeof e == `function`
                    ? `function ${e.name || `unnamed`}()`
                    : typeof e,
            )
            .join(`, `);
        throw TypeError(`${t}[${n}]`);
    }
}
var or = (e) => (Array.isArray(e) ? e : [e]);
function sr(e) {
    let t = Array.isArray(e[0]) ? e[0] : e;
    return (
        ar(
            t,
            `createSelector expects all input-selectors to be functions, but received the following types: `,
        ),
        t
    );
}
function cr(e, t) {
    let n = [],
        { length: r } = e;
    for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
    return n;
}
var lr = class {
        constructor(e) {
            this.value = e;
        }
        deref() {
            return this.value;
        }
    },
    ur = typeof WeakRef < `u` ? WeakRef : lr,
    dr = 0,
    fr = 1;
function pr() {
    return { s: dr, v: void 0, o: null, p: null };
}
function mr(e, t = {}) {
    let n = pr(),
        { resultEqualityCheck: r } = t,
        i,
        a = 0;
    function o() {
        let t = n,
            { length: o } = arguments;
        for (let e = 0, n = o; e < n; e++) {
            let n = arguments[e];
            if (typeof n == `function` || (typeof n == `object` && n)) {
                let e = t.o;
                e === null && (t.o = e = new WeakMap());
                let r = e.get(n);
                r === void 0 ? ((t = pr()), e.set(n, t)) : (t = r);
            } else {
                let e = t.p;
                e === null && (t.p = e = new Map());
                let r = e.get(n);
                r === void 0 ? ((t = pr()), e.set(n, t)) : (t = r);
            }
        }
        let s = t,
            c;
        if (t.s === fr) c = t.v;
        else if (((c = e.apply(null, arguments)), a++, r)) {
            let e = i?.deref?.() ?? i;
            (e != null && r(e, c) && ((c = e), a !== 0 && a--),
                (i =
                    (typeof c == `object` && c) || typeof c == `function`
                        ? new ur(c)
                        : c));
        }
        return ((s.s = fr), (s.v = c), c);
    }
    return (
        (o.clearCache = () => {
            ((n = pr()), o.resetResultsCount());
        }),
        (o.resultsCount = () => a),
        (o.resetResultsCount = () => {
            a = 0;
        }),
        o
    );
}
function hr(e, ...t) {
    let n = typeof e == `function` ? { memoize: e, memoizeOptions: t } : e,
        r = (...e) => {
            let t = 0,
                r = 0,
                i,
                a = {},
                o = e.pop();
            (typeof o == `object` && ((a = o), (o = e.pop())),
                rr(
                    o,
                    `createSelector expects an output function after the inputs, but received: [${typeof o}]`,
                ));
            let {
                    memoize: s,
                    memoizeOptions: c = [],
                    argsMemoize: l = mr,
                    argsMemoizeOptions: u = [],
                    devModeChecks: d = {},
                } = { ...n, ...a },
                f = or(c),
                p = or(u),
                m = sr(e),
                h = s(
                    function () {
                        return (t++, o.apply(null, arguments));
                    },
                    ...f,
                ),
                g = l(
                    function () {
                        r++;
                        let e = cr(m, arguments);
                        return ((i = h.apply(null, e)), i);
                    },
                    ...p,
                );
            return Object.assign(g, {
                resultFunc: o,
                memoizedResultFunc: h,
                dependencies: m,
                dependencyRecomputations: () => r,
                resetDependencyRecomputations: () => {
                    r = 0;
                },
                lastResult: () => i,
                recomputations: () => t,
                resetRecomputations: () => {
                    t = 0;
                },
                memoize: s,
                argsMemoize: l,
            });
        };
    return (Object.assign(r, { withTypes: () => r }), r);
}
var R = hr(mr),
    gr = Object.assign(
        (e, t = R) => {
            ir(
                e,
                `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
            );
            let n = Object.keys(e);
            return t(
                n.map((t) => e[t]),
                (...e) => e.reduce((e, t, r) => ((e[n[r]] = t), e), {}),
            );
        },
        { withTypes: () => gr },
    ),
    _r = (e) => e.legend.settings,
    vr = (e) => e.legend.size;
R([(e) => e.legend.payload, _r], (e, t) => {
    var { itemSorter: n } = t,
        r = e.flat(1);
    return n ? _e(r, n) : r;
});
var yr = 1;
function br() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
        [t, n] = (0, j.useState)({ height: 0, left: 0, top: 0, width: 0 });
    return [
        t,
        (0, j.useCallback)(
            (e) => {
                if (e != null) {
                    var r = e.getBoundingClientRect(),
                        i = {
                            height: r.height,
                            left: r.left,
                            top: r.top,
                            width: r.width,
                        };
                    (Math.abs(i.height - t.height) > yr ||
                        Math.abs(i.left - t.left) > yr ||
                        Math.abs(i.top - t.top) > yr ||
                        Math.abs(i.width - t.width) > yr) &&
                        n({
                            height: i.height,
                            left: i.left,
                            top: i.top,
                            width: i.width,
                        });
                }
            },
            [t.width, t.height, t.top, t.left, ...e],
        ),
    ];
}
function xr(e) {
    return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Sr = (typeof Symbol == `function` && Symbol.observable) || `@@observable`,
    Cr = () => Math.random().toString(36).substring(7).split(``).join(`.`),
    wr = {
        INIT: `@@redux/INIT${Cr()}`,
        REPLACE: `@@redux/REPLACE${Cr()}`,
        PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Cr()}`,
    };
function Tr(e) {
    if (typeof e != `object` || !e) return !1;
    let t = e;
    for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
    return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Er(e, t, n) {
    if (typeof e != `function`) throw Error(xr(2));
    if (
        (typeof t == `function` && typeof n == `function`) ||
        (typeof n == `function` && typeof arguments[3] == `function`)
    )
        throw Error(xr(0));
    if (
        (typeof t == `function` && n === void 0 && ((n = t), (t = void 0)),
        n !== void 0)
    ) {
        if (typeof n != `function`) throw Error(xr(1));
        return n(Er)(e, t);
    }
    let r = e,
        i = t,
        a = new Map(),
        o = a,
        s = 0,
        c = !1;
    function l() {
        o === a &&
            ((o = new Map()),
            a.forEach((e, t) => {
                o.set(t, e);
            }));
    }
    function u() {
        if (c) throw Error(xr(3));
        return i;
    }
    function d(e) {
        if (typeof e != `function`) throw Error(xr(4));
        if (c) throw Error(xr(5));
        let t = !0;
        l();
        let n = s++;
        return (
            o.set(n, e),
            function () {
                if (t) {
                    if (c) throw Error(xr(6));
                    ((t = !1), l(), o.delete(n), (a = null));
                }
            }
        );
    }
    function f(e) {
        if (!Tr(e)) throw Error(xr(7));
        if (e.type === void 0) throw Error(xr(8));
        if (typeof e.type != `string`) throw Error(xr(17));
        if (c) throw Error(xr(9));
        try {
            ((c = !0), (i = r(i, e)));
        } finally {
            c = !1;
        }
        return (
            (a = o).forEach((e) => {
                e();
            }),
            e
        );
    }
    function p(e) {
        if (typeof e != `function`) throw Error(xr(10));
        ((r = e), f({ type: wr.REPLACE }));
    }
    function m() {
        let e = d;
        return {
            subscribe(t) {
                if (typeof t != `object` || !t) throw Error(xr(11));
                function n() {
                    let e = t;
                    e.next && e.next(u());
                }
                return (n(), { unsubscribe: e(n) });
            },
            [Sr]() {
                return this;
            },
        };
    }
    return (
        f({ type: wr.INIT }),
        { dispatch: f, subscribe: d, getState: u, replaceReducer: p, [Sr]: m }
    );
}
function Dr(e) {
    Object.keys(e).forEach((t) => {
        let n = e[t];
        if (n(void 0, { type: wr.INIT }) === void 0) throw Error(xr(12));
        if (n(void 0, { type: wr.PROBE_UNKNOWN_ACTION() }) === void 0)
            throw Error(xr(13));
    });
}
function Or(e) {
    let t = Object.keys(e),
        n = {};
    for (let r = 0; r < t.length; r++) {
        let i = t[r];
        typeof e[i] == `function` && (n[i] = e[i]);
    }
    let r = Object.keys(n),
        i;
    try {
        Dr(n);
    } catch (e) {
        i = e;
    }
    return function (e = {}, t) {
        if (i) throw i;
        let a = !1,
            o = {};
        for (let i = 0; i < r.length; i++) {
            let s = r[i],
                c = n[s],
                l = e[s],
                u = c(l, t);
            if (u === void 0) throw (t && t.type, Error(xr(14)));
            ((o[s] = u), (a ||= u !== l));
        }
        return ((a ||= r.length !== Object.keys(e).length), a ? o : e);
    };
}
function kr(...e) {
    return e.length === 0
        ? (e) => e
        : e.length === 1
          ? e[0]
          : e.reduce(
                (e, t) =>
                    (...n) =>
                        e(t(...n)),
            );
}
function Ar(...e) {
    return (t) => (n, r) => {
        let i = t(n, r),
            a = () => {
                throw Error(xr(15));
            },
            o = { getState: i.getState, dispatch: (e, ...t) => a(e, ...t) };
        return (
            (a = kr(...e.map((e) => e(o)))(i.dispatch)), { ...i, dispatch: a }
        );
    };
}
function jr(e) {
    return Tr(e) && `type` in e && typeof e.type == `string`;
}
var Mr = Symbol.for(`immer-nothing`),
    Nr = Symbol.for(`immer-draftable`),
    Pr = Symbol.for(`immer-state`);
function Fr(e, ...t) {
    throw Error(
        `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`,
    );
}
var Ir = Object,
    Lr = Ir.getPrototypeOf,
    Rr = `constructor`,
    zr = `prototype`,
    Br = `configurable`,
    Vr = `enumerable`,
    Hr = `writable`,
    Ur = `value`,
    Wr = (e) => !!e && !!e[Pr];
function Gr(e) {
    return !e || (typeof e != `object` && typeof e != `function`)
        ? !1
        : Jr(e) || ti(e) || !!e[Nr] || !!e[Rr]?.[Nr] || ni(e) || ri(e);
}
var Kr = Ir[zr][Rr].toString(),
    qr = new WeakMap();
function Jr(e) {
    if (!e || !ii(e)) return !1;
    let t = Lr(e);
    if (t === null || t === Ir[zr]) return !0;
    let n = Ir.hasOwnProperty.call(t, Rr) && t[Rr];
    if (n === Object) return !0;
    if (!ai(n)) return !1;
    let r = qr.get(n);
    return (
        r === void 0 && ((r = Function.toString.call(n)), qr.set(n, r)),
        r === Kr
    );
}
function Yr(e, t, n = !0) {
    let r = Xr(e);
    if (r === 0) {
        let r = n ? Reflect.ownKeys(e) : Ir.keys(e);
        for (let n = 0; n < r.length; n++) {
            let i = r[n];
            t(i, e[i], e);
        }
    } else if (r === 1) for (let n = 0; n < e.length; n++) t(n, e[n], e);
    else e.forEach((n, r) => t(r, n, e));
}
function Xr(e) {
    let t = e[Pr];
    return t ? t.type_ : ti(e) ? 1 : ni(e) ? 2 : ri(e) ? 3 : 0;
}
var Zr = (e, t, n = Xr(e)) =>
        n === 2 ? e.has(t) : Ir[zr].hasOwnProperty.call(e, t),
    Qr = (e, t, n = Xr(e)) => (n === 2 ? e.get(t) : e[t]),
    $r = (e, t, n, r = Xr(e)) => {
        r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
    };
function ei(e, t) {
    return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
var ti = Array.isArray,
    ni = (e) => e instanceof Map,
    ri = (e) => e instanceof Set,
    ii = (e) => typeof e == `object`,
    ai = (e) => typeof e == `function`,
    oi = (e) => typeof e == `boolean`;
function si(e) {
    let t = +e;
    return Number.isInteger(t) && String(t) === e;
}
var ci = (e) => e.copy_ || e.base_,
    li = (e) => (e.modified_ ? e.copy_ : e.base_),
    ui = Array[zr][Symbol.iterator];
function di(e, t) {
    if (ni(e)) return new Map(e);
    if (ri(e)) return new Set(e);
    if (ti(e))
        return Ir.isFrozen(e) &&
            Ir.getPrototypeOf(e) === Array[zr] &&
            e[Symbol.iterator] === ui &&
            (t !== !0 || !e.includes(void 0))
            ? [...e]
            : Array[zr].slice.call(e);
    let n = Jr(e);
    if (t === !0 || (t === `class_only` && !n)) {
        let t = Ir.getOwnPropertyDescriptors(e);
        delete t[Pr];
        let n = Reflect.ownKeys(t);
        for (let r = 0; r < n.length; r++) {
            let i = n[r],
                a = t[i];
            (a[Hr] === !1 && ((a[Hr] = !0), (a[Br] = !0)),
                (a.get || a.set) &&
                    (t[i] = { [Br]: !0, [Hr]: !0, [Vr]: a[Vr], [Ur]: e[i] }));
        }
        return Ir.create(Lr(e), t);
    }
    {
        let t = Lr(e);
        if (t !== null && n) return { ...e };
        let r = Ir.create(t);
        return Ir.assign(r, e);
    }
}
function fi(e, t = !1) {
    return (
        gi(e) ||
            Wr(e) ||
            !Gr(e) ||
            (Xr(e) > 1 &&
                Ir.defineProperties(e, {
                    set: hi,
                    add: hi,
                    clear: hi,
                    delete: hi,
                }),
            Ir.freeze(e),
            t && Yr(e, pi, !1)),
        e
    );
}
function pi(e, t) {
    t !== null && (typeof t == `object` || typeof t == `function`) && fi(t, !0);
}
function mi() {
    Fr(2);
}
var hi = { [Ur]: mi };
function gi(e) {
    return e === null || !ii(e) || Ir.isFrozen(e);
}
var _i = `MapSet`,
    vi = `Patches`,
    yi = `ArrayMethods`,
    bi = {};
function xi(e) {
    let t = bi[e];
    return (t || Fr(0, e), t);
}
var Si = (e) => !!bi[e],
    Ci,
    wi = () => Ci,
    Ti = (e, t) => ({
        drafts_: [],
        parent_: e,
        immer_: t,
        canAutoFreeze_: !0,
        unfinalizedDrafts_: 0,
        handledSet_: void 0,
        processedForPatches_: void 0,
        mapSetPlugin_: Si(_i) ? xi(_i) : void 0,
        arrayMethodsPlugin_: Si(yi) ? xi(yi) : void 0,
    });
function Ei(e, t) {
    t &&
        ((e.patchPlugin_ = xi(vi)),
        (e.patches_ = []),
        (e.inversePatches_ = []),
        (e.patchListener_ = t));
}
function Di(e) {
    (Oi(e), e.drafts_.forEach(Ai), (e.drafts_ = null));
}
function Oi(e) {
    e === Ci && (Ci = e.parent_);
}
var ki = (e) => (Ci = Ti(Ci, e));
function Ai(e) {
    e.type_ === 0 || e.type_ === 1 ? e.revoke_() : (e.revoked_ = !0);
}
function ji(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    let n = t.drafts_[0].draft_;
    if (e !== void 0 && e !== n) {
        (n[Pr].modified_ && (Di(t), Fr(4)), Gr(e) && (e = Mi(t, e)));
        let { patchPlugin_: r } = t;
        r && r.generateReplacementPatches_(n[Pr].base_, e, t);
    } else e = Mi(t, n);
    return (
        Ni(t) && (Pi(t), fi(e, !0)),
        Di(t),
        t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
        e === Mr ? void 0 : e
    );
}
function Mi(e, t) {
    if (gi(t)) return t;
    let n = t[Pr];
    if (!n) return Gi(t, e);
    if (!zi(n, e)) return t;
    if (!n.modified_) return n.base_;
    if (!n.finalized_) {
        let { callbacks_: t } = n;
        if (t) for (; t.length > 0;) t.pop()(e);
        Ui(n, e);
    }
    return n.copy_;
}
var Ni = (e) => !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_;
function Pi(e) {
    let t = e.drafts_;
    for (let e = t.length - 1; e >= 0; e--) {
        let n = t[e],
            { copy_: r } = n;
        if (!n.modified_ || !r || gi(r)) continue;
        if (!gi(n.base_) || n.type_ === 3) {
            fi(r, !0);
            continue;
        }
        let { assigned_: i } = n;
        if (n.type_ === 1 && n.allIndicesReassigned_) {
            if (Fi(i)) {
                fi(r, !0);
                continue;
            }
        } else
            i &&
                i.forEach((e, t) => {
                    e && Ii(n, r, t) && fi(Qr(r, t, n.type_), !0);
                });
        fi(r);
    }
}
function Fi(e) {
    for (let [t, n] of e) if (n && t !== `length`) return !0;
    return !1;
}
function Ii(e, t, n) {
    switch (e.type_) {
        case 2:
            return !0;
        case 1:
            return Li(n);
        default:
            return (
                typeof n == `string` &&
                Object.prototype.propertyIsEnumerable.call(t, n)
            );
    }
}
function Li(e) {
    let t = +e;
    return t >>> 0 === t && `` + t == `` + e;
}
function Ri(e) {
    ((e.finalized_ = !0), e.scope_.unfinalizedDrafts_--);
}
var zi = (e, t) => e.scope_ === t,
    Bi = [];
function Vi(e, t, n, r) {
    let i = ci(e),
        a = e.type_;
    if (r !== void 0 && Qr(i, r, a) === t) {
        $r(i, r, n, a);
        return;
    }
    if (!e.draftLocations_) {
        let t = (e.draftLocations_ = new Map());
        Yr(i, (e, n) => {
            if (Wr(n)) {
                let r = t.get(n) || [];
                (r.push(e), t.set(n, r));
            }
        });
    }
    let o = e.draftLocations_.get(t) ?? Bi;
    for (let e of o) $r(i, e, n, a);
}
function Hi(e, t, n) {
    e.callbacks_.push(function (r) {
        let i = t;
        if (!i || !zi(i, r)) return;
        r.mapSetPlugin_?.fixSetContents(i);
        let a = li(i);
        (Vi(e, i.draft_ ?? i, a, n), Ui(i, r));
    });
}
function Ui(e, t) {
    if (
        e.modified_ &&
        !e.finalized_ &&
        (e.type_ === 3 ||
            (e.type_ === 1 && e.allIndicesReassigned_) ||
            (e.assigned_?.size ?? 0) > 0)
    ) {
        let { patchPlugin_: n } = t;
        if (n) {
            let r = n.getPath(e);
            r && n.generatePatches_(e, r, t);
        }
        Ri(e);
    }
}
function Wi(e, t, n) {
    let { scope_: r } = e;
    if (Wr(n)) {
        let i = n[Pr];
        zi(i, r) &&
            i.callbacks_.push(function () {
                (ta(e), Vi(e, n, li(i), t));
            });
    } else
        Gr(n) &&
            e.callbacks_.push(function () {
                let i = ci(e);
                e.type_ === 3
                    ? i.has(n) && Gi(n, r)
                    : Qr(i, t, e.type_) === n &&
                      r.drafts_.length > 1 &&
                      (e.assigned_.get(t) ?? !1) === !0 &&
                      e.copy_ &&
                      Gi(Qr(e.copy_, t, e.type_), r);
            });
}
function Gi(e, t) {
    if (!t.immer_.autoFreeze_ && t.unfinalizedDrafts_ < 1) return e;
    let n = (t.handledSet_ ??= new Set());
    if (Wr(e) || n.has(e) || !Gr(e) || gi(e)) return e;
    n.add(e);
    let r = Xr(e),
        i = r === 3 ? new Set(e) : e;
    return (
        r === 3 && e.clear(),
        Yr(
            i,
            (n, i) => {
                if (
                    i === null ||
                    (typeof i != `object` && typeof i != `function`)
                )
                    r === 3 && e.add(i);
                else if (Wr(i)) {
                    let a = i[Pr];
                    zi(a, t)
                        ? ($r(e, n, li(a), r), Ri(a))
                        : r === 3 && e.add(i);
                } else (Gr(i) && Gi(i, t), r === 3 && e.add(i));
            },
            t.immer_.shouldUseStrictIteration(),
        ),
        e
    );
}
function Ki(e, t) {
    let n = ti(e),
        r = {
            type_: +!!n,
            scope_: t ? t.scope_ : wi(),
            modified_: !1,
            finalized_: !1,
            assigned_: void 0,
            parent_: t,
            base_: e,
            draft_: null,
            copy_: null,
            revoke_: null,
            isManual_: !1,
            callbacks_: void 0,
        },
        i = r,
        a = Ji;
    n && ((i = [r]), (a = Yi));
    let { revoke: o, proxy: s } = Proxy.revocable(i, a);
    return ((r.draft_ = s), (r.revoke_ = o), [s, r]);
}
var qi = Object.prototype.hasOwnProperty,
    Ji = {
        get(e, t) {
            if (t === Pr) return e;
            let n = e.scope_.arrayMethodsPlugin_,
                r = e.type_ === 1 && typeof t == `string`;
            if (r && n?.isArrayOperationMethod(t))
                return n.createMethodInterceptor(e, t);
            let i = ci(e);
            if (!qi.call(i, t)) return Qi(e, i, t);
            let a = i[t];
            if (
                e.finalized_ ||
                a === null ||
                (typeof a != `object` && typeof a != `function`) ||
                !Gr(a) ||
                (r &&
                    e.operationMethod &&
                    n?.isMutatingArrayMethod(e.operationMethod) &&
                    si(t))
            )
                return a;
            if (a === Xi(e.base_, t) || Zi(e, t, a)) {
                ta(e);
                let n = e.type_ === 1 ? +t : t,
                    r = ra(e.scope_, a, e, n);
                return (e.copy_[n] = r);
            }
            return a;
        },
        has(e, t) {
            return t in ci(e);
        },
        ownKeys(e) {
            return Reflect.ownKeys(ci(e));
        },
        set(e, t, n) {
            let r = ci(e),
                i = qi.call(r, t) ? void 0 : $i(r, t);
            if (i?.set) return (i.set.call(e.draft_, n), !0);
            if (!e.modified_) {
                let r = Xi(ci(e), t),
                    i = r?.[Pr];
                if (i && i.base_ === n)
                    return ((e.copy_[t] = n), e.assigned_.delete(t), !0);
                if (ei(n, r) && (n !== void 0 || Zr(e.base_, t, e.type_)))
                    return !0;
                (ta(e), ea(e));
            }
            return (
                (e.copy_[t] === n &&
                    (n !== void 0 || Zr(e.copy_, t, e.type_))) ||
                    (Number.isNaN(n) && Number.isNaN(e.copy_[t])) ||
                    ((e.copy_[t] = n), e.assigned_.set(t, !0), Wi(e, t, n)),
                !0
            );
        },
        deleteProperty(e, t) {
            return (
                ta(e),
                Xi(e.base_, t) !== void 0 || t in e.base_
                    ? (e.assigned_.set(t, !1), ea(e))
                    : e.assigned_.delete(t),
                e.copy_ && delete e.copy_[t],
                !0
            );
        },
        getOwnPropertyDescriptor(e, t) {
            let n = ci(e),
                r = Reflect.getOwnPropertyDescriptor(n, t);
            return (
                r && {
                    [Hr]: !0,
                    [Br]: e.type_ !== 1 || t !== `length`,
                    [Vr]: r[Vr],
                    [Ur]: n[t],
                }
            );
        },
        defineProperty() {
            Fr(11);
        },
        getPrototypeOf(e) {
            return Lr(e.base_);
        },
        setPrototypeOf() {
            Fr(12);
        },
    },
    Yi = {
        get(e, t, n) {
            return Ji.get(e[0], t, n);
        },
        has(e, t) {
            return t in ci(e[0]);
        },
        ownKeys(e) {
            return Reflect.ownKeys(ci(e[0]));
        },
        getOwnPropertyDescriptor(e, t) {
            return Ji.getOwnPropertyDescriptor(e[0], t);
        },
        defineProperty() {
            Fr(11);
        },
        getPrototypeOf(e) {
            return Lr(e[0].base_);
        },
        setPrototypeOf() {
            Fr(12);
        },
    };
((Yi.deleteProperty = function (e, t) {
    return Yi.set.call(this, e, t, void 0);
}),
    (Yi.set = function (e, t, n) {
        return Ji.set.call(this, e[0], t, n, e[0]);
    }));
function Xi(e, t) {
    let n = e[Pr];
    return (n ? ci(n) : e)[t];
}
function Zi(e, t, n) {
    if (e.type_ !== 1 || !e.allIndicesReassigned_ || !Gr(n) || n[Pr]) return !1;
    let r = e;
    return (r.baseRefs_ ??= new Set(r.base_)).has(n);
}
function Qi(e, t, n) {
    let r = $i(t, n);
    return r ? (Ur in r ? r[Ur] : r.get?.call(e.draft_)) : void 0;
}
function $i(e, t) {
    if (!(t in e)) return;
    let n = Lr(e);
    for (; n;) {
        let e = Object.getOwnPropertyDescriptor(n, t);
        if (e) return e;
        n = Lr(n);
    }
}
function ea(e) {
    e.modified_ || ((e.modified_ = !0), e.parent_ && ea(e.parent_));
}
function ta(e) {
    e.copy_ ||=
        ((e.assigned_ = new Map()),
        di(e.base_, e.scope_.immer_.useStrictShallowCopy_));
}
var na = class {
    constructor(e) {
        ((this.autoFreeze_ = !0),
            (this.useStrictShallowCopy_ = !1),
            (this.useStrictIteration_ = !1),
            (this.produce = (e, t, n) => {
                if (ai(e) && !ai(t)) {
                    let n = t;
                    t = e;
                    let r = this;
                    return function (e = n, ...i) {
                        return r.produce(e, (e) => t.call(this, e, ...i));
                    };
                }
                (ai(t) || Fr(6), n !== void 0 && !ai(n) && Fr(7));
                let r;
                if (Gr(e)) {
                    let i = ki(this),
                        a = ra(i, e, void 0),
                        o = !0;
                    try {
                        ((r = t(a)), (o = !1));
                    } finally {
                        o ? Di(i) : Oi(i);
                    }
                    return (Ei(i, n), ji(r, i));
                }
                if (!e || !ii(e)) {
                    if (
                        ((r = t(e)),
                        r === void 0 && (r = e),
                        r === Mr && (r = void 0),
                        this.autoFreeze_ && fi(r, !0),
                        n)
                    ) {
                        let t = [],
                            i = [];
                        (xi(vi).generateReplacementPatches_(e, r, {
                            patches_: t,
                            inversePatches_: i,
                        }),
                            n(t, i));
                    }
                    return r;
                }
                Fr(1, e);
            }),
            (this.produceWithPatches = (e, t) => {
                if (ai(e))
                    return (t, ...n) =>
                        this.produceWithPatches(t, (t) => e(t, ...n));
                let n, r;
                return [
                    this.produce(e, t, (e, t) => {
                        ((n = e), (r = t));
                    }),
                    n,
                    r,
                ];
            }),
            oi(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze));
        let t = e?.useStrictShallowCopy;
        ((oi(t) || t === `class_only`) && this.setUseStrictShallowCopy(t),
            oi(e?.useStrictIteration) &&
                this.setUseStrictIteration(e.useStrictIteration));
    }
    createDraft(e) {
        (Gr(e) || Fr(8), Wr(e) && (e = ia(e)));
        let t = ki(this),
            n = ra(t, e, void 0);
        return ((n[Pr].isManual_ = !0), Oi(t), n);
    }
    finishDraft(e, t) {
        let n = e && e[Pr];
        (n && n.isManual_) || Fr(9);
        let { scope_: r } = n;
        return (Ei(r, t), ji(void 0, r));
    }
    setAutoFreeze(e) {
        this.autoFreeze_ = e;
    }
    setUseStrictShallowCopy(e) {
        this.useStrictShallowCopy_ = e;
    }
    setUseStrictIteration(e) {
        this.useStrictIteration_ = e;
    }
    shouldUseStrictIteration() {
        return this.useStrictIteration_;
    }
    applyPatches(e, t) {
        let n;
        for (n = t.length - 1; n >= 0; n--) {
            let r = t[n];
            if (r.path.length === 0 && r.op === `replace`) {
                e = r.value;
                break;
            }
        }
        n > -1 && (t = t.slice(n + 1));
        let r = xi(vi).applyPatches_;
        return Wr(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
    }
};
function ra(e, t, n, r) {
    let [i, a] = ni(t)
        ? xi(_i).proxyMap_(t, n)
        : ri(t)
          ? xi(_i).proxySet_(t, n)
          : Ki(t, n);
    return (
        (n?.scope_ ?? wi()).drafts_.push(a),
        (a.callbacks_ = n?.callbacks_ ?? []),
        (a.key_ = r),
        n && r !== void 0
            ? Hi(n, a, r)
            : a.callbacks_.push(function (e) {
                  e.mapSetPlugin_?.fixSetContents(a);
                  let { patchPlugin_: t } = e;
                  a.modified_ && t && t.generatePatches_(a, [], e);
              }),
        i
    );
}
function ia(e) {
    return (Wr(e) || Fr(10, e), aa(e));
}
function aa(e) {
    if (!Gr(e) || gi(e)) return e;
    let t = e[Pr],
        n,
        r = !0;
    if (t) {
        if (!t.modified_) return t.base_;
        ((t.finalized_ = !0),
            (n = di(e, t.scope_.immer_.useStrictShallowCopy_)),
            (r = t.scope_.immer_.shouldUseStrictIteration()));
    } else n = di(e, !0);
    let i = n,
        a = ri(n);
    a && (n = new Set());
    let o = t && !a ? t.base_ : void 0;
    return (
        Yr(
            i,
            (e, r) => {
                (o === void 0 || r !== Qr(o, e, t.type_)) && $r(n, e, aa(r));
            },
            r,
        ),
        t && (t.finalized_ = !1),
        n
    );
}
globalThis.Iterator?.from;
var oa = new na().produce;
function sa(e) {
    return ({ dispatch: t, getState: n }) =>
        (r) =>
        (i) =>
            typeof i == `function` ? i(t, n, e) : r(i);
}
var ca = sa(),
    la = sa,
    ua =
        typeof window < `u` && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
            ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
            : function () {
                  if (arguments.length !== 0)
                      return typeof arguments[0] == `object`
                          ? kr
                          : kr.apply(null, arguments);
              };
typeof window < `u` &&
    window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__;
function da(e, t) {
    function n(...n) {
        if (t) {
            let r = t(...n);
            if (!r) throw Error(bo(0));
            return {
                type: e,
                payload: r.payload,
                ...(`meta` in r && { meta: r.meta }),
                ...(`error` in r && { error: r.error }),
            };
        }
        return { type: e, payload: n[0] };
    }
    return (
        (n.toString = () => `${e}`),
        (n.type = e),
        (n.match = (t) => t != null && t.type === e && jr(t)),
        n
    );
}
var fa = class e extends Array {
    constructor(...t) {
        (super(...t), Object.setPrototypeOf(this, e.prototype));
    }
    static get [Symbol.species]() {
        return e;
    }
    concat(...e) {
        return super.concat.apply(this, e);
    }
    prepend(...t) {
        return t.length === 1 && Array.isArray(t[0])
            ? new e(...t[0].concat(this))
            : new e(...t.concat(this));
    }
};
function pa(e) {
    return Gr(e) ? oa(e, () => {}) : e;
}
function ma(e, t, n) {
    return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function ha(e) {
    return typeof e == `boolean`;
}
var ga = () =>
        function (e) {
            let {
                    thunk: t = !0,
                    immutableCheck: n = !0,
                    serializableCheck: r = !0,
                    actionCreatorCheck: i = !0,
                } = e ?? {},
                a = new fa();
            return (t && (ha(t) ? a.push(ca) : a.push(la(t.extraArgument))), a);
        },
    _a = `RTK_autoBatch`,
    z = () => (e) => ({ payload: e, meta: { [_a]: !0 } }),
    va = (e) => (t) => {
        setTimeout(t, e);
    },
    ya = (e, t, n) => (r) => {
        let i = !1,
            a,
            o,
            s = () => {
                i || ((i = !0), t?.(a), clearTimeout(o), r());
            };
        ((a = e(s)), (o = setTimeout(s, n)));
    },
    ba =
        (e = { type: `raf` }) =>
        (t) =>
        (...n) => {
            let r = t(...n),
                i = !0,
                a = !1,
                o = !1,
                s = new Map(),
                c,
                l =
                    e.type === `tick`
                        ? queueMicrotask
                        : e.type === `raf`
                          ? typeof window < `u` && window.requestAnimationFrame
                              ? ya(
                                    window.requestAnimationFrame,
                                    window.cancelAnimationFrame,
                                    100,
                                )
                              : va(10)
                          : e.type === `callback`
                            ? e.queueNotification
                            : va(e.timeout),
                u = () => {
                    ((o = !1),
                        a &&
                            ((a = !1),
                            (c ??= Array.from(s.values())),
                            c.forEach((e) => e())));
                };
            return Object.assign({}, r, {
                subscribe(e) {
                    let t = () => i && e(),
                        n = r.subscribe(t);
                    return (
                        s.set(t, e),
                        (c = void 0),
                        () => {
                            (n(), s.delete(t), (c = void 0));
                        }
                    );
                },
                dispatch(e) {
                    try {
                        return (
                            (i = !e?.meta?.[_a]),
                            (a = !i),
                            a && (o || ((o = !0), l(u))),
                            r.dispatch(e)
                        );
                    } finally {
                        i = !0;
                    }
                },
            });
        },
    xa = (e) =>
        function (t) {
            let { autoBatch: n = !0 } = t ?? {},
                r = new fa(e);
            return (n && r.push(ba(typeof n == `object` ? n : void 0)), r);
        };
function Sa(e) {
    let t = ga(),
        {
            reducer: n = void 0,
            middleware: r,
            devTools: i = !0,
            duplicateMiddlewareCheck: a = !0,
            preloadedState: o = void 0,
            enhancers: s = void 0,
        } = e || {},
        c;
    if (typeof n == `function`) c = n;
    else if (Tr(n)) c = Or(n);
    else throw Error(bo(1));
    let l;
    l = typeof r == `function` ? r(t) : t();
    let u = kr;
    i && (u = ua({ trace: !1, ...(typeof i == `object` && i) }));
    let d = xa(Ar(...l)),
        f = typeof s == `function` ? s(d) : d(),
        p = u(...f);
    return Er(c, o, p);
}
function Ca(e) {
    let t = {},
        n = [],
        r,
        i = {
            addCase(e, n) {
                let r = typeof e == `string` ? e : e.type;
                if (!r) throw Error(bo(28));
                if (r in t) throw Error(bo(29));
                return ((t[r] = n), i);
            },
            addAsyncThunk(e, r) {
                return (
                    r.pending && (t[e.pending.type] = r.pending),
                    r.rejected && (t[e.rejected.type] = r.rejected),
                    r.fulfilled && (t[e.fulfilled.type] = r.fulfilled),
                    r.settled &&
                        n.push({ matcher: e.settled, reducer: r.settled }),
                    i
                );
            },
            addMatcher(e, t) {
                return (n.push({ matcher: e, reducer: t }), i);
            },
            addDefaultCase(e) {
                return ((r = e), i);
            },
        };
    return (e(i), [t, n, r]);
}
function wa(e) {
    return typeof e == `function`;
}
function Ta(e, t) {
    let [n, r, i] = Ca(t),
        a;
    if (wa(e)) a = () => pa(e());
    else {
        let t = pa(e);
        a = () => t;
    }
    function o(e, t, n) {
        if (Wr(e)) {
            let r = t(e, n);
            return r === void 0 ? e : r;
        }
        if (Gr(e)) return oa(e, (e) => t(e, n));
        {
            let r = t(e, n);
            if (r === void 0) {
                if (e === null) return e;
                throw Error(bo(9));
            }
            return r;
        }
    }
    function s(e = a(), t) {
        let s = n[t.type],
            c;
        for (let { matcher: e, reducer: n } of r)
            e(t) && n && (c ??= []).push(n);
        if (!s && !c) return i ? o(e, i, t) : e;
        if ((s && (e = o(e, s, t)), c)) for (let n of c) e = o(e, n, t);
        return e;
    }
    return ((s.getInitialState = a), s);
}
var Ea = `ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW`,
    Da = (e = 21) => {
        let t = ``,
            n = e;
        for (; n--;) t += Ea[(Math.random() * 64) | 0];
        return t;
    },
    Oa = Symbol.for(`rtk-slice-createasyncthunk`);
function ka(e, t) {
    return `${e}/${t}`;
}
function Aa({ creators: e } = {}) {
    let t = e?.asyncThunk?.[Oa];
    return function (e) {
        let { name: n, reducerPath: r = n } = e;
        if (!n) throw Error(bo(11));
        let i =
                (typeof e.reducers == `function`
                    ? e.reducers(Na())
                    : e.reducers) || {},
            a = Object.keys(i),
            o = {
                sliceCaseReducersByName: {},
                sliceCaseReducersByType: {},
                actionCreators: {},
                sliceMatchers: [],
            },
            s = {
                addCase(e, t) {
                    let n = typeof e == `string` ? e : e.type;
                    if (!n) throw Error(bo(12));
                    if (n in o.sliceCaseReducersByType) throw Error(bo(13));
                    return ((o.sliceCaseReducersByType[n] = t), s);
                },
                addMatcher(e, t) {
                    return (
                        o.sliceMatchers.push({ matcher: e, reducer: t }), s
                    );
                },
                exposeAction(e, t) {
                    return ((o.actionCreators[e] = t), s);
                },
                exposeCaseReducer(e, t) {
                    return ((o.sliceCaseReducersByName[e] = t), s);
                },
            };
        a.forEach((r) => {
            let a = i[r],
                o = {
                    reducerName: r,
                    type: ka(n, r),
                    createNotation: typeof e.reducers == `function`,
                };
            Fa(a) ? La(o, a, s, t) : Pa(o, a, s);
        });
        function c() {
            let [t = {}, n = [], r = void 0] =
                    typeof e.extraReducers == `function`
                        ? Ca(e.extraReducers)
                        : [e.extraReducers],
                i = { ...t, ...o.sliceCaseReducersByType };
            return Ta(e.initialState, (e) => {
                for (let t in i) e.addCase(t, i[t]);
                for (let t of o.sliceMatchers)
                    e.addMatcher(t.matcher, t.reducer);
                for (let t of n) e.addMatcher(t.matcher, t.reducer);
                r && e.addDefaultCase(r);
            });
        }
        let l = (e) => e,
            u = new Map(),
            d = new WeakMap(),
            f;
        function p(e, t) {
            return ((f ||= c()), f(e, t));
        }
        function m() {
            return ((f ||= c()), f.getInitialState());
        }
        function h(t, n = !1) {
            function r(e) {
                let i = e[t];
                return (i === void 0 && n && (i = ma(d, r, m)), i);
            }
            function i(t = l) {
                return ma(
                    ma(u, n, () => new WeakMap()),
                    t,
                    () => {
                        let r = {};
                        for (let [i, a] of Object.entries(e.selectors ?? {}))
                            r[i] = ja(a, t, () => ma(d, t, m), n);
                        return r;
                    },
                );
            }
            return {
                reducerPath: t,
                getSelectors: i,
                get selectors() {
                    return i(r);
                },
                selectSlice: r,
            };
        }
        let g = {
            name: n,
            reducer: p,
            actions: o.actionCreators,
            caseReducers: o.sliceCaseReducersByName,
            getInitialState: m,
            ...h(r),
            injectInto(e, { reducerPath: t, ...n } = {}) {
                let i = t ?? r;
                return (
                    e.inject({ reducerPath: i, reducer: p }, n),
                    { ...g, ...h(i, !0) }
                );
            },
        };
        return g;
    };
}
function ja(e, t, n, r) {
    function i(i, ...a) {
        let o = t(i);
        return (o === void 0 && r && (o = n()), e(o, ...a));
    }
    return ((i.unwrapped = e), i);
}
var Ma = Aa();
function Na() {
    function e(e, t) {
        return {
            _reducerDefinitionType: `asyncThunk`,
            payloadCreator: e,
            ...t,
        };
    }
    return (
        (e.withTypes = () => e),
        {
            reducer(e) {
                return Object.assign(
                    {
                        [e.name](...t) {
                            return e(...t);
                        },
                    }[e.name],
                    { _reducerDefinitionType: `reducer` },
                );
            },
            preparedReducer(e, t) {
                return {
                    _reducerDefinitionType: `reducerWithPrepare`,
                    prepare: e,
                    reducer: t,
                };
            },
            asyncThunk: e,
        }
    );
}
function Pa({ type: e, reducerName: t, createNotation: n }, r, i) {
    let a, o;
    if (`reducer` in r) {
        if (n && !Ia(r)) throw Error(bo(17));
        ((a = r.reducer), (o = r.prepare));
    } else a = r;
    i.addCase(e, a)
        .exposeCaseReducer(t, a)
        .exposeAction(t, o ? da(e, o) : da(e));
}
function Fa(e) {
    return e._reducerDefinitionType === `asyncThunk`;
}
function Ia(e) {
    return e._reducerDefinitionType === `reducerWithPrepare`;
}
function La({ type: e, reducerName: t }, n, r, i) {
    if (!i) throw Error(bo(18));
    let {
            payloadCreator: a,
            fulfilled: o,
            pending: s,
            rejected: c,
            settled: l,
            options: u,
        } = n,
        d = i(e, a, u);
    (r.exposeAction(t, d),
        o && r.addCase(d.fulfilled, o),
        s && r.addCase(d.pending, s),
        c && r.addCase(d.rejected, c),
        l && r.addMatcher(d.settled, l),
        r.exposeCaseReducer(t, {
            fulfilled: o || Ra,
            pending: s || Ra,
            rejected: c || Ra,
            settled: l || Ra,
        }));
}
function Ra() {}
var za = `task`,
    Ba = `listener`,
    Va = `completed`,
    Ha = `cancelled`,
    Ua = `task-${Ha}`,
    Wa = `task-${Va}`,
    Ga = `${Ba}-${Ha}`,
    Ka = `${Ba}-${Va}`,
    qa = class {
        code;
        name = `TaskAbortError`;
        message;
        constructor(e) {
            ((this.code = e), (this.message = `${za} ${Ha} (reason: ${e})`));
        }
    },
    Ja = (e, t) => {
        if (typeof e != `function`) throw TypeError(bo(32));
    },
    Ya = () => {},
    Xa = (e, t = Ya) => (e.catch(t), e),
    Za = (e, t) => (
        e.addEventListener(`abort`, t, { once: !0 }),
        () => e.removeEventListener(`abort`, t)
    ),
    Qa = (e) => {
        if (e.aborted) throw new qa(e.reason);
    };
function $a(e, t) {
    let n = Ya;
    return new Promise((r, i) => {
        let a = () => i(new qa(e.reason));
        e.aborted
            ? (Xa(t), a())
            : ((n = Za(e, a)), t.finally(() => n()).then(r, i));
    }).finally(() => {
        n = Ya;
    });
}
var eo = async (e, t) => {
        try {
            return (
                await Promise.resolve(), { status: `ok`, value: await e() }
            );
        } catch (e) {
            return {
                status: e instanceof qa ? `cancelled` : `rejected`,
                error: e,
            };
        } finally {
            t?.();
        }
    },
    to = (e) => (t) => Xa($a(e, t).then((t) => (Qa(e), t))),
    no = (e) => {
        let t = to(e);
        return (e) => {
            let n;
            return Xa(
                t(
                    new Promise((t) => {
                        n = setTimeout(t, e);
                    }),
                ).finally(() => clearTimeout(n)),
            );
        };
    },
    { assign: ro } = Object,
    io = {},
    ao = `listenerMiddleware`,
    oo = async (e) => {
        for (; e.size;) await Promise.all(e);
    },
    so = (e, t, n, r) => (i, a) => {
        Ja(i, `taskExecutor`);
        let o = new AbortController(),
            { signal: s } = o,
            c = Za(e, () => o.abort(e.reason)),
            l = eo(
                async () => {
                    (Qa(e), Qa(s));
                    let t = new Set(),
                        a;
                    try {
                        a = await i({
                            getState: n.getState,
                            dispatch: n.dispatch,
                            pause: to(s),
                            delay: no(s),
                            signal: s,
                            fork: so(s, t, n, r),
                        });
                    } finally {
                        await oo(t);
                    }
                    return (Qa(s), a);
                },
                () => {
                    (c(), o.abort(Wa));
                },
            ),
            u = Ya,
            d = Xa(
                new Promise((t, n) => {
                    let r = () => n(new qa(e.reason));
                    e.aborted ? r() : ((u = Za(e, r)), l.then(t));
                }).finally(() => {
                    (u(), (u = Ya));
                }),
            );
        if (a?.autoJoin) {
            let e = l.then((n) => {
                (t.delete(e),
                    n.status === `rejected` &&
                        mo(r, n.error, { raisedBy: `fork` }));
            });
            t.add(e);
        }
        return {
            result: d,
            cancel() {
                o.abort(Ua);
            },
        };
    },
    co = (e, t, n, r) => {
        let i = async (i, a) => {
            Qa(t);
            let { timeout: o, checkCurrent: s = !1 } =
                    typeof a == `number` ? { timeout: a } : (a ?? {}),
                c = Ya,
                l = [
                    new Promise((t, a) => {
                        if (s) {
                            let e = r();
                            if (i(n, e, e)) {
                                t([n, e, e]);
                                return;
                            }
                        }
                        let o = e({
                            predicate: i,
                            effect: (e, n) => {
                                (n.unsubscribe(),
                                    t([e, n.getState(), n.getOriginalState()]));
                            },
                        });
                        c = () => {
                            (o(), a());
                        };
                    }),
                ],
                u;
            o != null &&
                l.push(
                    new Promise((e) => {
                        u = setTimeout(e, o, null);
                    }),
                );
            try {
                let e = await $a(t, Promise.race(l));
                return (Qa(t), e);
            } finally {
                (clearTimeout(u), c());
            }
        };
        return (e, t) => Xa(i(e, t));
    },
    lo = (e) => {
        let {
            type: t,
            actionCreator: n,
            matcher: r,
            predicate: i,
            effect: a,
        } = e;
        if (t) i = da(t).match;
        else if (n) ((t = n.type), (i = n.match));
        else if (r) i = r;
        else if (!i) throw Error(bo(21));
        return (
            Ja(a, `options.listener`), { predicate: i, type: t, effect: a }
        );
    },
    uo = ro(
        (e) => {
            let { type: t, predicate: n, effect: r } = lo(e);
            return {
                id: Da(),
                effect: r,
                type: t,
                predicate: n,
                pending: new Set(),
                unsubscribe: () => {
                    throw Error(bo(22));
                },
            };
        },
        { withTypes: () => uo },
    ),
    fo = (e, t) => {
        let { type: n, effect: r, predicate: i } = lo(t);
        return Array.from(e.values()).find(
            (e) =>
                (typeof n == `string` ? e.type === n : e.predicate === i) &&
                e.effect === r,
        );
    },
    po = (e, t) => {
        (e.unsubscribe(),
            t?.cancelActive &&
                e.pending.forEach((e) => {
                    e.abort(Ga);
                }));
    };
function mo(e, t, n) {
    try {
        e(t, n);
    } catch (e) {
        setTimeout(() => {
            throw e;
        }, 0);
    }
}
var ho = ro(da(`${ao}/add`), { withTypes: () => ho }),
    go = da(`${ao}/removeAll`),
    _o = ro(da(`${ao}/remove`), { withTypes: () => _o }),
    vo = (...e) => {
        console.error(`${ao}/error`, ...e);
    },
    yo = (e = {}) => {
        let t = new Map(),
            n = new Set(),
            { extra: r, onError: i = vo } = e;
        Ja(i, `onError`);
        let a,
            o = () => {
                if (!a) {
                    let e = Array.from(t.values()),
                        n = new Set(),
                        r = !1;
                    for (let t of e)
                        typeof t.type == `string` ? n.add(t.type) : (r = !0);
                    a = { entries: e, types: n, anyType: r };
                }
                return a;
            },
            s = (e) => {
                t.has(e.id) || (t.set(e.id, e), (a = void 0));
            },
            c = (e) => (
                (e.unsubscribe = () => {
                    t.delete(e.id) && (a = void 0);
                }),
                s(e),
                (t) => po(e, t)
            ),
            l = (e) => {
                let n = fo(t, e) ?? uo(e);
                return c(n);
            };
        ro(l, { withTypes: () => l });
        let u = (e) => {
            let n = fo(t, e);
            return (n && po(n, e), !!n);
        };
        ro(u, { withTypes: () => u });
        let d = async (e, t, a, o) => {
                let c = new AbortController(),
                    { signal: u } = c,
                    d = co(l, u, t, a.getState),
                    f = new Set();
                try {
                    (e.pending.add(c),
                        n.add(c),
                        await e.effect(
                            t,
                            ro({}, a, {
                                getOriginalState: o,
                                condition: (e, t) => d(e, t).then(Boolean),
                                take: d,
                                delay: no(u),
                                pause: to(u),
                                extra: r,
                                signal: u,
                                fork: so(u, f, a, i),
                                unsubscribe: e.unsubscribe,
                                subscribe: () => {
                                    s(e);
                                },
                                cancelActiveListeners: () => {
                                    e.pending.forEach((e, t, n) => {
                                        e !== c && (e.abort(Ga), n.delete(e));
                                    });
                                },
                                cancel: () => {
                                    (c.abort(Ga), e.pending.delete(c));
                                },
                                throwIfCancelled: () => {
                                    Qa(u);
                                },
                            }),
                        ));
                } catch (e) {
                    e instanceof qa || mo(i, e, { raisedBy: `effect` });
                } finally {
                    (await oo(f),
                        c.abort(Ka),
                        n.delete(c),
                        e.pending.delete(c));
                }
            },
            f = () => {
                (n.forEach((e) => {
                    e.abort(Ga);
                }),
                    t.clear(),
                    (a = void 0));
            };
        return {
            middleware: (e) => (t) => (n) => {
                if (!jr(n)) return t(n);
                if (ho.match(n)) return l(n.payload);
                if (go.match(n)) {
                    f();
                    return;
                }
                if (_o.match(n)) return u(n.payload);
                let r = e.getState(),
                    a = () => {
                        if (r === io) throw Error(bo(23));
                        return r;
                    },
                    s;
                try {
                    s = t(n);
                    let { entries: c, types: l, anyType: u } = o();
                    if (u || l.has(n.type)) {
                        let t = e.getState();
                        for (let o of c) {
                            if (typeof o.type == `string` && o.type !== n.type)
                                continue;
                            let s = !1;
                            try {
                                s = o.predicate(n, t, r);
                            } catch (e) {
                                mo(i, e, { raisedBy: `predicate` });
                            }
                            s && d(o, n, e, a);
                        }
                    }
                } finally {
                    r = io;
                }
                return s;
            },
            startListening: l,
            stopListening: u,
            clearListeners: f,
        };
    };
function bo(e) {
    return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var xo = Ma({
        name: `chartLayout`,
        initialState: {
            layoutType: `horizontal`,
            width: 0,
            height: 0,
            margin: { top: 5, right: 5, bottom: 5, left: 5 },
            scale: 1,
        },
        reducers: {
            setLayout(e, t) {
                e.layoutType = t.payload;
            },
            setChartSize(e, t) {
                ((e.width = t.payload.width), (e.height = t.payload.height));
            },
            setMargin(e, t) {
                ((e.margin.top = t.payload.top ?? 0),
                    (e.margin.right = t.payload.right ?? 0),
                    (e.margin.bottom = t.payload.bottom ?? 0),
                    (e.margin.left = t.payload.left ?? 0));
            },
            setScale(e, t) {
                e.scale = t.payload;
            },
        },
    }),
    {
        setMargin: So,
        setLayout: Co,
        setChartSize: wo,
        setScale: To,
    } = xo.actions,
    Eo = xo.reducer;
function Do(e, t, n) {
    return Array.isArray(e) && e && t + n !== 0 ? e.slice(t, n + 1) : e;
}
function B(e) {
    return Number.isFinite(e);
}
function Oo(e) {
    return typeof e == `number` && e > 0 && Number.isFinite(e);
}
function ko(e, t) {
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
function Ao(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? ko(Object(n), !0).forEach(function (t) {
                  jo(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : ko(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function jo(e, t, n) {
    return (
        (t = Mo(t)) in e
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
function Mo(e) {
    var t = No(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function No(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Po(e, t, n) {
    return F(e) || F(t)
        ? n
        : jn(t)
          ? d(e, t, n)
          : typeof t == `function`
            ? t(e)
            : n;
}
var Fo = (e, t, n) => {
        if (t && n) {
            var { width: r, height: i } = n,
                { align: a, verticalAlign: o, layout: s } = t;
            if (
                (s === `vertical` || (s === `horizontal` && o === `middle`)) &&
                a !== `center` &&
                P(e[a])
            )
                return Ao(Ao({}, e), {}, { [a]: e[a] + (r || 0) });
            if (
                (s === `horizontal` || (s === `vertical` && a === `center`)) &&
                o !== `middle` &&
                P(e[o])
            )
                return Ao(Ao({}, e), {}, { [o]: e[o] + (i || 0) });
        }
        return e;
    },
    Io = (e, t) =>
        (e === `horizontal` && t === `xAxis`) ||
        (e === `vertical` && t === `yAxis`) ||
        (e === `centric` && t === `angleAxis`) ||
        (e === `radial` && t === `radiusAxis`),
    Lo = (e, t, n, r) => {
        if (r) return e.map((e) => e.coordinate);
        var i,
            a,
            o = e.map(
                (e) => (
                    e.coordinate === t && (i = !0),
                    e.coordinate === n && (a = !0),
                    e.coordinate
                ),
            );
        return (i || o.push(t), a || o.push(n), o);
    },
    Ro = (e, t, n) => {
        if (!e) return null;
        var {
            duplicateDomain: r,
            type: i,
            range: a,
            scale: o,
            realScaleType: s,
            isCategorical: c,
            categoricalDomain: l,
            tickCount: u,
            ticks: d,
            niceTicks: f,
            axisType: p,
        } = e;
        if (!o) return null;
        var m = s === `scaleBand` && o.bandwidth ? o.bandwidth() / 2 : 2,
            h =
                (t || n) && i === `category` && o.bandwidth
                    ? o.bandwidth() / m
                    : 0;
        return (
            (h =
                p === `angleAxis` && a && a.length >= 2
                    ? On(a[0] - a[1]) * 2 * h
                    : h),
            t && (d || f)
                ? (d || f || [])
                      .map((e, t) => {
                          var n = r ? r.indexOf(e) : e,
                              i = o.map(n);
                          return B(i)
                              ? {
                                    coordinate: i + h,
                                    value: e,
                                    offset: h,
                                    index: t,
                                }
                              : null;
                      })
                      .filter(zn)
                : c && l
                  ? l
                        .map((e, t) => {
                            var n = o.map(e);
                            return B(n)
                                ? {
                                      coordinate: n + h,
                                      value: e,
                                      index: t,
                                      offset: h,
                                  }
                                : null;
                        })
                        .filter(zn)
                  : o.ticks && !n && u != null
                    ? o
                          .ticks(u)
                          .map((e, t) => {
                              var n = o.map(e);
                              return B(n)
                                  ? {
                                        coordinate: n + h,
                                        value: e,
                                        index: t,
                                        offset: h,
                                    }
                                  : null;
                          })
                          .filter(zn)
                    : o
                          .domain()
                          .map((e, t) => {
                              var n = o.map(e);
                              return B(n)
                                  ? {
                                        coordinate: n + h,
                                        value: r ? r[e] : e,
                                        index: t,
                                        offset: h,
                                    }
                                  : null;
                          })
                          .filter(zn)
        );
    },
    zo = (e, t) => {
        if (!t || t.length !== 2 || !P(t[0]) || !P(t[1])) return e;
        var n = Math.min(t[0], t[1]),
            r = Math.max(t[0], t[1]),
            i = [e[0], e[1]];
        return (
            (!P(e[0]) || e[0] < n) && (i[0] = n),
            (!P(e[1]) || e[1] > r) && (i[1] = r),
            i[0] > r && (i[0] = r),
            i[1] < n && (i[1] = n),
            i
        );
    },
    Bo = {
        sign: (e) => {
            var t = e.length;
            if (!(t <= 0)) {
                var n = e[0]?.length;
                if (!(n == null || n <= 0))
                    for (var r = 0; r < n; ++r)
                        for (var i = 0, a = 0, o = 0; o < t; ++o) {
                            var s = e[o]?.[r];
                            if (s != null) {
                                var c = s[1],
                                    l = s[0],
                                    u = kn(c) ? l : c;
                                u >= 0
                                    ? ((s[0] = i), (i += u), (s[1] = i))
                                    : ((s[0] = a), (a += u), (s[1] = a));
                            }
                        }
            }
        },
        expand: Cn,
        none: vn,
        silhouette: wn,
        wiggle: Tn,
        positive: (e) => {
            var t = e.length;
            if (!(t <= 0)) {
                var n = e[0]?.length;
                if (!(n == null || n <= 0))
                    for (var r = 0; r < n; ++r)
                        for (var i = 0, a = 0; a < t; ++a) {
                            var o = e[a]?.[r];
                            if (o != null) {
                                var s = kn(o[1]) ? o[0] : o[1];
                                s >= 0
                                    ? ((o[0] = i), (i += s), (o[1] = i))
                                    : ((o[0] = 0), (o[1] = 0));
                            }
                        }
            }
        },
    },
    Vo = (e, t, n) => {
        var r = Bo[n] ?? vn,
            i = Sn()
                .keys(t)
                .value((e, t) => Number(Po(e, t, 0)))
                .order(yn)
                .offset(r)(e);
        return (
            i.forEach((n, r) => {
                n.forEach((n, i) => {
                    var a = Po(e[i], t[r], 0);
                    Array.isArray(a) &&
                        a.length === 2 &&
                        P(a[0]) &&
                        P(a[1]) &&
                        ((n[0] = a[0]), (n[1] = a[1]));
                });
            }),
            i
        );
    };
function Ho(e) {
    return e == null ? void 0 : String(e);
}
function Uo(e) {
    var { axis: t, ticks: n, bandSize: r, entry: i, index: a, dataKey: o } = e;
    if (t.type === `category`) {
        if (!t.allowDuplicatedCategory && t.dataKey && !F(i[t.dataKey])) {
            var s = Ln(n, `value`, i[t.dataKey]);
            if (s) return s.coordinate + r / 2;
        }
        return n != null && n[a] ? n[a].coordinate + r / 2 : null;
    }
    var c = Po(i, F(o) ? t.dataKey : o),
        l = t.scale.map(c);
    return P(l) ? l : null;
}
var Wo = (e) => {
        var {
            axis: t,
            ticks: n,
            offset: r,
            bandSize: i,
            entry: a,
            index: o,
        } = e;
        if (t.type === `category`) return n[o] ? n[o].coordinate + r : null;
        var s = Po(a, t.dataKey, t.scale.domain()[o]);
        if (F(s)) return null;
        var c = t.scale.map(s);
        return P(c) ? c - i / 2 + r : null;
    },
    Go = (e) => {
        var { numericAxis: t } = e,
            n = t.scale.domain();
        if (t.type === `number`) {
            var r = Math.min(n[0], n[1]),
                i = Math.max(n[0], n[1]);
            return r <= 0 && i >= 0 ? 0 : i < 0 ? i : r;
        }
        return n[0];
    },
    Ko = (e) => {
        var t = e.flat(2).filter(P);
        return [Math.min(...t), Math.max(...t)];
    },
    qo = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]],
    Jo = (e, t, n) => {
        if (e != null)
            return qo(
                Object.keys(e).reduce(
                    (r, i) => {
                        var a = e[i];
                        if (!a) return r;
                        var { stackedData: o } = a,
                            s = o.reduce(
                                (e, r) => {
                                    var i = Ko(Do(r, t, n));
                                    return !B(i[0]) || !B(i[1])
                                        ? e
                                        : [
                                              Math.min(e[0], i[0]),
                                              Math.max(e[1], i[1]),
                                          ];
                                },
                                [1 / 0, -1 / 0],
                            );
                        return [Math.min(s[0], r[0]), Math.max(s[1], r[1])];
                    },
                    [1 / 0, -1 / 0],
                ),
            );
    },
    Yo = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
    Xo = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
    Zo = (e, t, n) => {
        if (e && e.scale && e.scale.bandwidth) {
            var r = e.scale.bandwidth();
            if (!n || r > 0) return r;
        }
        if (e && t && t.length >= 2) {
            for (
                var i = _e(t, (e) => e.coordinate),
                    a = 1 / 0,
                    o = 1,
                    s = i.length;
                o < s;
                o++
            ) {
                var c = i[o],
                    l = i[o - 1];
                a = Math.min((c?.coordinate || 0) - (l?.coordinate || 0), a);
            }
            return a === 1 / 0 ? 0 : a;
        }
        return n ? void 0 : 0;
    };
function Qo(e) {
    var {
        tooltipEntrySettings: t,
        dataKey: n,
        payload: r,
        value: i,
        name: a,
    } = e;
    return Ao(Ao({}, t), {}, { dataKey: n, payload: r, value: i, name: a });
}
function $o(e, t) {
    if (e) return String(e);
    if (typeof t == `string`) return t;
}
var es = (e, t) => {
        if (t === `horizontal`) return e.relativeX;
        if (t === `vertical`) return e.relativeY;
    },
    ts = (e, t) => (t === `centric` ? e.angle : e.radius),
    ns = (e) => e.layout.width,
    rs = (e) => e.layout.height,
    is = (e) => e.layout.scale,
    as = (e) => e.layout.margin,
    os = R(
        (e) => e.cartesianAxis.xAxis,
        (e) => Object.values(e),
    ),
    ss = R(
        (e) => e.cartesianAxis.yAxis,
        (e) => Object.values(e),
    ),
    cs = `data-recharts-item-index`;
function ls(e, t) {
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
function us(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? ls(Object(n), !0).forEach(function (t) {
                  ds(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : ls(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function ds(e, t, n) {
    return (
        (t = fs(t)) in e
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
function fs(e) {
    var t = ps(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function ps(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var ms = (e) => e.brush.height;
function hs(e) {
    return ss(e).reduce(
        (e, t) =>
            t.orientation === `left` && !t.mirror && !t.hide
                ? e + (typeof t.width == `number` ? t.width : 60)
                : e,
        0,
    );
}
function gs(e) {
    return ss(e).reduce(
        (e, t) =>
            t.orientation === `right` && !t.mirror && !t.hide
                ? e + (typeof t.width == `number` ? t.width : 60)
                : e,
        0,
    );
}
function _s(e) {
    return os(e).reduce(
        (e, t) =>
            t.orientation === `top` && !t.mirror && !t.hide ? e + t.height : e,
        0,
    );
}
function vs(e) {
    return os(e).reduce(
        (e, t) =>
            t.orientation === `bottom` && !t.mirror && !t.hide
                ? e + t.height
                : e,
        0,
    );
}
var V = R(
        [ns, rs, as, ms, hs, gs, _s, vs, _r, vr],
        (e, t, n, r, i, a, o, s, c, l) => {
            var u = { left: (n.left || 0) + i, right: (n.right || 0) + a },
                d = us(
                    us(
                        {},
                        { top: (n.top || 0) + o, bottom: (n.bottom || 0) + s },
                    ),
                    u,
                ),
                f = d.bottom;
            ((d.bottom += r), (d = Fo(d, c, l)));
            var p = e - d.left - d.right,
                m = t - d.top - d.bottom;
            return us(
                us({ brushBottom: f }, d),
                {},
                { width: Math.max(p, 0), height: Math.max(m, 0) },
            );
        },
    ),
    ys = R(V, (e) => ({
        x: e.left,
        y: e.top,
        width: e.width,
        height: e.height,
    })),
    bs = R(ns, rs, (e, t) => ({ x: 0, y: 0, width: e, height: t })),
    xs = (0, j.createContext)(null),
    Ss = () => (0, j.useContext)(xs) != null,
    Cs = (e) => e.brush,
    ws = R([Cs, V, as], (e, t, n) => ({
        height: e.height,
        x: P(e.x) ? e.x : t.left,
        y: P(e.y) ? e.y : t.top + t.height + t.brushBottom - (n?.bottom || 0),
        width: P(e.width) ? e.width : t.width,
    })),
    Ts = function (e, t) {
        var n = [...arguments].slice(2);
        if (
            typeof console < `u` &&
            console.warn &&
            (t === void 0 &&
                console.warn(`LogUtils requires an error message argument`),
            !e)
        ) {
            if (t === void 0)
                console.warn(
                    `Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.`,
                );
            else {
                var r = 0;
                console.warn(t.replace(/%s/g, () => n[r++]));
            }
        }
    },
    Es = {
        width: `100%`,
        height: `100%`,
        debounce: 0,
        minWidth: 0,
        initialDimension: { width: -1, height: -1 },
    },
    Ds = (e, t, n) => {
        var {
                width: r = Es.width,
                height: i = Es.height,
                aspect: a,
                maxHeight: o,
            } = n,
            s = An(r) ? e : Number(r),
            c = An(i) ? t : Number(i);
        return (
            a &&
                a > 0 &&
                (s ? (c = s / a) : c && (s = c * a),
                o && c != null && c > o && (c = o)),
            { calculatedWidth: s, calculatedHeight: c }
        );
    },
    Os = { width: 0, height: 0, overflow: `visible` },
    ks = { width: 0, overflowX: `visible` },
    As = { height: 0, overflowY: `visible` },
    js = {},
    Ms = (e) => {
        var { width: t, height: n } = e,
            r = An(t),
            i = An(n);
        return r && i ? Os : r ? ks : i ? As : js;
    };
function Ns(e) {
    var { width: t, height: n, aspect: r } = e,
        i = t,
        a = n;
    return (
        i === void 0 && a === void 0
            ? ((i = Es.width), (a = Es.height))
            : i === void 0
              ? (i = r && r > 0 ? void 0 : Es.width)
              : a === void 0 && (a = r && r > 0 ? void 0 : Es.height),
        { width: i, height: a }
    );
}
function Ps() {
    return (
        (Ps = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Ps.apply(null, arguments)
    );
}
function Fs(e, t) {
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
function Is(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Fs(Object(n), !0).forEach(function (t) {
                  Ls(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Fs(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Ls(e, t, n) {
    return (
        (t = Rs(t)) in e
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
function Rs(e) {
    var t = zs(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function zs(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Bs = (0, j.createContext)(Es.initialDimension);
function Vs(e) {
    return Oo(e.width) && Oo(e.height);
}
function Hs(e) {
    var { children: t, width: n, height: r } = e,
        i = (0, j.useMemo)(() => ({ width: n, height: r }), [n, r]);
    return Vs(i) ? j.createElement(Bs.Provider, { value: i }, t) : null;
}
var Us = () => (0, j.useContext)(Bs),
    Ws = (0, j.forwardRef)((e, t) => {
        var {
                aspect: n,
                initialDimension: r = Es.initialDimension,
                width: i,
                height: a,
                minWidth: o = Es.minWidth,
                minHeight: s,
                maxHeight: c,
                children: l,
                debounce: u = Es.debounce,
                id: d,
                className: f,
                onResize: p,
                style: m = {},
            } = e,
            h = (0, j.useRef)(null),
            g = (0, j.useRef)();
        ((g.current = p), (0, j.useImperativeHandle)(t, () => h.current));
        var [_, v] = (0, j.useState)({
                containerWidth: r.width,
                containerHeight: r.height,
            }),
            y = (0, j.useCallback)((e, t) => {
                v((n) => {
                    var r = Math.round(e),
                        i = Math.round(t);
                    return n.containerWidth === r && n.containerHeight === i
                        ? n
                        : { containerWidth: r, containerHeight: i };
                });
            }, []);
        (0, j.useEffect)(() => {
            if (h.current == null || typeof ResizeObserver > `u`) return Bn;
            var e = (e) => {
                var t,
                    n = e[0];
                if (n != null) {
                    var { width: r, height: i } = n.contentRect;
                    (y(r, i), (t = g.current) == null || t.call(g, r, i));
                }
            };
            u > 0 && (e = ye(e, u, { trailing: !0, leading: !1 }));
            var t = new ResizeObserver(e),
                { width: n, height: r } = h.current.getBoundingClientRect();
            return (
                y(n, r),
                t.observe(h.current),
                () => {
                    t.disconnect();
                }
            );
        }, [y, u]);
        var { containerWidth: b, containerHeight: x } = _;
        Ts(!n || n > 0, `The aspect(%s) must be greater than zero.`, n);
        var { calculatedWidth: C, calculatedHeight: w } = Ds(b, x, {
            width: i,
            height: a,
            aspect: n,
            maxHeight: c,
        });
        return (
            Ts(
                (C != null && C > 0) || (w != null && w > 0),
                `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,
                C,
                w,
                i,
                a,
                o,
                s,
                n,
            ),
            j.createElement(
                `div`,
                {
                    id: d ? `${d}` : void 0,
                    className: S(`recharts-responsive-container`, f),
                    style: Is(
                        Is({}, m),
                        {},
                        {
                            width: i,
                            height: a,
                            minWidth: o,
                            minHeight: s,
                            maxHeight: c,
                        },
                    ),
                    ref: h,
                },
                j.createElement(
                    `div`,
                    { style: Ms({ width: i, height: a }) },
                    j.createElement(Hs, { width: C, height: w }, l),
                ),
            )
        );
    }),
    Gs = (0, j.forwardRef)((e, t) => {
        var n = Us();
        if (Oo(n.width) && Oo(n.height)) return e.children;
        var { width: r, height: i } = Ns({
                width: e.width,
                height: e.height,
                aspect: e.aspect,
            }),
            { calculatedWidth: a, calculatedHeight: o } = Ds(void 0, void 0, {
                width: r,
                height: i,
                aspect: e.aspect,
                maxHeight: e.maxHeight,
            });
        return P(a) && P(o)
            ? j.createElement(Hs, { width: a, height: o }, e.children)
            : j.createElement(Ws, Ps({}, e, { width: r, height: i, ref: t }));
    });
function Ks(e) {
    if (e)
        return {
            x: e.x,
            y: e.y,
            upperWidth: `upperWidth` in e ? e.upperWidth : e.width,
            lowerWidth: `lowerWidth` in e ? e.lowerWidth : e.width,
            width: e.width,
            height: e.height,
        };
}
var qs = () => {
        var e = Ss(),
            t = L(ys),
            n = L(ws),
            r = L(Cs)?.padding;
        return !e || !n || !r
            ? t
            : {
                  width: n.width - r.left - r.right,
                  height: n.height - r.top - r.bottom,
                  x: r.left,
                  y: r.top,
              };
    },
    Js = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        brushBottom: 0,
    },
    Ys = () => L(V) ?? Js,
    Xs = () => L(ns),
    Zs = () => L(rs),
    H = (e) => e.layout.layoutType,
    Qs = () => L(H),
    $s = () => {
        var e = Qs();
        if (e === `horizontal` || e === `vertical`) return e;
    },
    ec = (e) => {
        var t = e.layout.layoutType;
        if (t === `centric` || t === `radial`) return t;
    },
    tc = () => Qs() !== void 0,
    nc = (e) => {
        var t = I(),
            n = Ss(),
            { width: r, height: i } = e,
            a = Us(),
            o = r,
            s = i;
        return (
            a &&
                ((o = a.width > 0 ? a.width : r),
                (s = a.height > 0 ? a.height : i)),
            (0, j.useEffect)(() => {
                !n && Oo(o) && Oo(s) && t(wo({ width: o, height: s }));
            }, [t, n, o, s]),
            null
        );
    },
    rc = Symbol.for(`immer-nothing`),
    ic = Symbol.for(`immer-draftable`),
    ac = Symbol.for(`immer-state`);
function oc(e, ...t) {
    throw Error(
        `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`,
    );
}
var sc = Object.getPrototypeOf;
function cc(e) {
    return !!e && !!e[ac];
}
function lc(e) {
    return e
        ? fc(e) ||
              Array.isArray(e) ||
              !!e[ic] ||
              !!e.constructor?.[ic] ||
              vc(e) ||
              yc(e)
        : !1;
}
var uc = Object.prototype.constructor.toString(),
    dc = new WeakMap();
function fc(e) {
    if (!e || typeof e != `object`) return !1;
    let t = Object.getPrototypeOf(e);
    if (t === null || t === Object.prototype) return !0;
    let n = Object.hasOwnProperty.call(t, `constructor`) && t.constructor;
    if (n === Object) return !0;
    if (typeof n != `function`) return !1;
    let r = dc.get(n);
    return (
        r === void 0 && ((r = Function.toString.call(n)), dc.set(n, r)),
        r === uc
    );
}
function pc(e, t, n = !0) {
    mc(e) === 0
        ? (n ? Reflect.ownKeys(e) : Object.keys(e)).forEach((n) => {
              t(n, e[n], e);
          })
        : e.forEach((n, r) => t(r, n, e));
}
function mc(e) {
    let t = e[ac];
    return t ? t.type_ : Array.isArray(e) ? 1 : vc(e) ? 2 : yc(e) ? 3 : 0;
}
function hc(e, t) {
    return mc(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
}
function gc(e, t, n) {
    let r = mc(e);
    r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
}
function _c(e, t) {
    return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function vc(e) {
    return e instanceof Map;
}
function yc(e) {
    return e instanceof Set;
}
function bc(e) {
    return e.copy_ || e.base_;
}
function xc(e, t) {
    if (vc(e)) return new Map(e);
    if (yc(e)) return new Set(e);
    if (Array.isArray(e)) return Array.prototype.slice.call(e);
    let n = fc(e);
    if (t === !0 || (t === `class_only` && !n)) {
        let t = Object.getOwnPropertyDescriptors(e);
        delete t[ac];
        let n = Reflect.ownKeys(t);
        for (let r = 0; r < n.length; r++) {
            let i = n[r],
                a = t[i];
            (a.writable === !1 && ((a.writable = !0), (a.configurable = !0)),
                (a.get || a.set) &&
                    (t[i] = {
                        configurable: !0,
                        writable: !0,
                        enumerable: a.enumerable,
                        value: e[i],
                    }));
        }
        return Object.create(sc(e), t);
    }
    {
        let t = sc(e);
        if (t !== null && n) return { ...e };
        let r = Object.create(t);
        return Object.assign(r, e);
    }
}
function Sc(e, t = !1) {
    return (
        Tc(e) ||
            cc(e) ||
            !lc(e) ||
            (mc(e) > 1 &&
                Object.defineProperties(e, {
                    set: wc,
                    add: wc,
                    clear: wc,
                    delete: wc,
                }),
            Object.freeze(e),
            t && Object.values(e).forEach((e) => Sc(e, !0))),
        e
    );
}
function Cc() {
    oc(2);
}
var wc = { value: Cc };
function Tc(e) {
    return typeof e != `object` || !e || Object.isFrozen(e);
}
var Ec = {};
function Dc(e) {
    let t = Ec[e];
    return (t || oc(0, e), t);
}
var Oc;
function kc() {
    return Oc;
}
function Ac(e, t) {
    return {
        drafts_: [],
        parent_: e,
        immer_: t,
        canAutoFreeze_: !0,
        unfinalizedDrafts_: 0,
    };
}
function jc(e, t) {
    t &&
        (Dc(`Patches`),
        (e.patches_ = []),
        (e.inversePatches_ = []),
        (e.patchListener_ = t));
}
function Mc(e) {
    (Nc(e), e.drafts_.forEach(Fc), (e.drafts_ = null));
}
function Nc(e) {
    e === Oc && (Oc = e.parent_);
}
function Pc(e) {
    return (Oc = Ac(Oc, e));
}
function Fc(e) {
    let t = e[ac];
    t.type_ === 0 || t.type_ === 1 ? t.revoke_() : (t.revoked_ = !0);
}
function Ic(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    let n = t.drafts_[0];
    return (
        e !== void 0 && e !== n
            ? (n[ac].modified_ && (Mc(t), oc(4)),
              lc(e) && ((e = Lc(t, e)), t.parent_ || zc(t, e)),
              t.patches_ &&
                  Dc(`Patches`).generateReplacementPatches_(
                      n[ac].base_,
                      e,
                      t.patches_,
                      t.inversePatches_,
                  ))
            : (e = Lc(t, n, [])),
        Mc(t),
        t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
        e === rc ? void 0 : e
    );
}
function Lc(e, t, n) {
    if (Tc(t)) return t;
    let r = e.immer_.shouldUseStrictIteration(),
        i = t[ac];
    if (!i) return (pc(t, (r, a) => Rc(e, i, t, r, a, n), r), t);
    if (i.scope_ !== e) return t;
    if (!i.modified_) return (zc(e, i.base_, !0), i.base_);
    if (!i.finalized_) {
        ((i.finalized_ = !0), i.scope_.unfinalizedDrafts_--);
        let t = i.copy_,
            a = t,
            o = !1;
        (i.type_ === 3 && ((a = new Set(t)), t.clear(), (o = !0)),
            pc(a, (r, a) => Rc(e, i, t, r, a, n, o), r),
            zc(e, t, !1),
            n &&
                e.patches_ &&
                Dc(`Patches`).generatePatches_(
                    i,
                    n,
                    e.patches_,
                    e.inversePatches_,
                ));
    }
    return i.copy_;
}
function Rc(e, t, n, r, i, a, o) {
    if (i == null || (typeof i != `object` && !o)) return;
    let s = Tc(i);
    if (!s || o) {
        if (cc(i)) {
            let o = Lc(
                e,
                i,
                a && t && t.type_ !== 3 && !hc(t.assigned_, r)
                    ? a.concat(r)
                    : void 0,
            );
            if ((gc(n, r, o), cc(o))) e.canAutoFreeze_ = !1;
            else return;
        } else o && n.add(i);
        if (lc(i) && !s) {
            if (
                (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1) ||
                (t && t.base_ && t.base_[r] === i && s)
            )
                return;
            (Lc(e, i),
                (!t || !t.scope_.parent_) &&
                    typeof r != `symbol` &&
                    (vc(n)
                        ? n.has(r)
                        : Object.prototype.propertyIsEnumerable.call(n, r)) &&
                    zc(e, i));
        }
    }
}
function zc(e, t, n = !1) {
    !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && Sc(t, n);
}
function Bc(e, t) {
    let n = Array.isArray(e),
        r = {
            type_: +!!n,
            scope_: t ? t.scope_ : kc(),
            modified_: !1,
            finalized_: !1,
            assigned_: {},
            parent_: t,
            base_: e,
            draft_: null,
            copy_: null,
            revoke_: null,
            isManual_: !1,
        },
        i = r,
        a = Vc;
    n && ((i = [r]), (a = Hc));
    let { revoke: o, proxy: s } = Proxy.revocable(i, a);
    return ((r.draft_ = s), (r.revoke_ = o), s);
}
var Vc = {
        get(e, t) {
            if (t === ac) return e;
            let n = bc(e);
            if (!hc(n, t)) return Wc(e, n, t);
            let r = n[t];
            return e.finalized_ || !lc(r)
                ? r
                : r === Uc(e.base_, t)
                  ? (qc(e), (e.copy_[t] = Yc(r, e)))
                  : r;
        },
        has(e, t) {
            return t in bc(e);
        },
        ownKeys(e) {
            return Reflect.ownKeys(bc(e));
        },
        set(e, t, n) {
            let r = Gc(bc(e), t);
            if (r?.set) return (r.set.call(e.draft_, n), !0);
            if (!e.modified_) {
                let r = Uc(bc(e), t),
                    i = r?.[ac];
                if (i && i.base_ === n)
                    return ((e.copy_[t] = n), (e.assigned_[t] = !1), !0);
                if (_c(n, r) && (n !== void 0 || hc(e.base_, t))) return !0;
                (qc(e), Kc(e));
            }
            return (
                (e.copy_[t] === n && (n !== void 0 || t in e.copy_)) ||
                    (Number.isNaN(n) && Number.isNaN(e.copy_[t])) ||
                    ((e.copy_[t] = n), (e.assigned_[t] = !0)),
                !0
            );
        },
        deleteProperty(e, t) {
            return (
                Uc(e.base_, t) !== void 0 || t in e.base_
                    ? ((e.assigned_[t] = !1), qc(e), Kc(e))
                    : delete e.assigned_[t],
                e.copy_ && delete e.copy_[t],
                !0
            );
        },
        getOwnPropertyDescriptor(e, t) {
            let n = bc(e),
                r = Reflect.getOwnPropertyDescriptor(n, t);
            return (
                r && {
                    writable: !0,
                    configurable: e.type_ !== 1 || t !== `length`,
                    enumerable: r.enumerable,
                    value: n[t],
                }
            );
        },
        defineProperty() {
            oc(11);
        },
        getPrototypeOf(e) {
            return sc(e.base_);
        },
        setPrototypeOf() {
            oc(12);
        },
    },
    Hc = {};
(pc(Vc, (e, t) => {
    Hc[e] = function () {
        return ((arguments[0] = arguments[0][0]), t.apply(this, arguments));
    };
}),
    (Hc.deleteProperty = function (e, t) {
        return Hc.set.call(this, e, t, void 0);
    }),
    (Hc.set = function (e, t, n) {
        return Vc.set.call(this, e[0], t, n, e[0]);
    }));
function Uc(e, t) {
    let n = e[ac];
    return (n ? bc(n) : e)[t];
}
function Wc(e, t, n) {
    let r = Gc(t, n);
    return r ? (`value` in r ? r.value : r.get?.call(e.draft_)) : void 0;
}
function Gc(e, t) {
    if (!(t in e)) return;
    let n = sc(e);
    for (; n;) {
        let e = Object.getOwnPropertyDescriptor(n, t);
        if (e) return e;
        n = sc(n);
    }
}
function Kc(e) {
    e.modified_ || ((e.modified_ = !0), e.parent_ && Kc(e.parent_));
}
function qc(e) {
    e.copy_ ||= xc(e.base_, e.scope_.immer_.useStrictShallowCopy_);
}
var Jc = class {
    constructor(e) {
        ((this.autoFreeze_ = !0),
            (this.useStrictShallowCopy_ = !1),
            (this.useStrictIteration_ = !0),
            (this.produce = (e, t, n) => {
                if (typeof e == `function` && typeof t != `function`) {
                    let n = t;
                    t = e;
                    let r = this;
                    return function (e = n, ...i) {
                        return r.produce(e, (e) => t.call(this, e, ...i));
                    };
                }
                (typeof t != `function` && oc(6),
                    n !== void 0 && typeof n != `function` && oc(7));
                let r;
                if (lc(e)) {
                    let i = Pc(this),
                        a = Yc(e, void 0),
                        o = !0;
                    try {
                        ((r = t(a)), (o = !1));
                    } finally {
                        o ? Mc(i) : Nc(i);
                    }
                    return (jc(i, n), Ic(r, i));
                }
                if (!e || typeof e != `object`) {
                    if (
                        ((r = t(e)),
                        r === void 0 && (r = e),
                        r === rc && (r = void 0),
                        this.autoFreeze_ && Sc(r, !0),
                        n)
                    ) {
                        let t = [],
                            i = [];
                        (Dc(`Patches`).generateReplacementPatches_(e, r, t, i),
                            n(t, i));
                    }
                    return r;
                }
                oc(1, e);
            }),
            (this.produceWithPatches = (e, t) => {
                if (typeof e == `function`)
                    return (t, ...n) =>
                        this.produceWithPatches(t, (t) => e(t, ...n));
                let n, r;
                return [
                    this.produce(e, t, (e, t) => {
                        ((n = e), (r = t));
                    }),
                    n,
                    r,
                ];
            }),
            typeof e?.autoFreeze == `boolean` &&
                this.setAutoFreeze(e.autoFreeze),
            typeof e?.useStrictShallowCopy == `boolean` &&
                this.setUseStrictShallowCopy(e.useStrictShallowCopy),
            typeof e?.useStrictIteration == `boolean` &&
                this.setUseStrictIteration(e.useStrictIteration));
    }
    createDraft(e) {
        (lc(e) || oc(8), cc(e) && (e = Xc(e)));
        let t = Pc(this),
            n = Yc(e, void 0);
        return ((n[ac].isManual_ = !0), Nc(t), n);
    }
    finishDraft(e, t) {
        let n = e && e[ac];
        (n && n.isManual_) || oc(9);
        let { scope_: r } = n;
        return (jc(r, t), Ic(void 0, r));
    }
    setAutoFreeze(e) {
        this.autoFreeze_ = e;
    }
    setUseStrictShallowCopy(e) {
        this.useStrictShallowCopy_ = e;
    }
    setUseStrictIteration(e) {
        this.useStrictIteration_ = e;
    }
    shouldUseStrictIteration() {
        return this.useStrictIteration_;
    }
    applyPatches(e, t) {
        let n;
        for (n = t.length - 1; n >= 0; n--) {
            let r = t[n];
            if (r.path.length === 0 && r.op === `replace`) {
                e = r.value;
                break;
            }
        }
        n > -1 && (t = t.slice(n + 1));
        let r = Dc(`Patches`).applyPatches_;
        return cc(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
    }
};
function Yc(e, t) {
    let n = vc(e)
        ? Dc(`MapSet`).proxyMap_(e, t)
        : yc(e)
          ? Dc(`MapSet`).proxySet_(e, t)
          : Bc(e, t);
    return ((t ? t.scope_ : kc()).drafts_.push(n), n);
}
function Xc(e) {
    return (cc(e) || oc(10, e), Zc(e));
}
function Zc(e) {
    if (!lc(e) || Tc(e)) return e;
    let t = e[ac],
        n,
        r = !0;
    if (t) {
        if (!t.modified_) return t.base_;
        ((t.finalized_ = !0),
            (n = xc(e, t.scope_.immer_.useStrictShallowCopy_)),
            (r = t.scope_.immer_.shouldUseStrictIteration()));
    } else n = xc(e, !0);
    return (
        pc(
            n,
            (e, t) => {
                gc(n, e, Zc(t));
            },
            r,
        ),
        t && (t.finalized_ = !1),
        n
    );
}
new Jc().produce;
function U(e) {
    return e;
}
var Qc = Ma({
        name: `legend`,
        initialState: {
            settings: {
                layout: `horizontal`,
                align: `center`,
                verticalAlign: `middle`,
                itemSorter: `value`,
            },
            size: { width: 0, height: 0 },
            payload: [],
        },
        reducers: {
            setLegendSize(e, t) {
                ((e.size.width = t.payload.width),
                    (e.size.height = t.payload.height));
            },
            setLegendSettings(e, t) {
                ((e.settings.align = t.payload.align),
                    (e.settings.layout = t.payload.layout),
                    (e.settings.verticalAlign = t.payload.verticalAlign),
                    (e.settings.itemSorter = t.payload.itemSorter));
            },
            addLegendPayload: {
                reducer(e, t) {
                    e.payload.push(U(t.payload));
                },
                prepare: z(),
            },
            replaceLegendPayload: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload,
                        i = ia(e).payload.indexOf(U(n));
                    i > -1 && (e.payload[i] = U(r));
                },
                prepare: z(),
            },
            removeLegendPayload: {
                reducer(e, t) {
                    var n = ia(e).payload.indexOf(U(t.payload));
                    n > -1 && e.payload.splice(n, 1);
                },
                prepare: z(),
            },
        },
    }),
    {
        setLegendSize: $c,
        setLegendSettings: el,
        addLegendPayload: tl,
        replaceLegendPayload: nl,
        removeLegendPayload: rl,
    } = Qc.actions,
    il = Qc.reducer,
    al = n((e) => {
        var t = y();
        (t.useSyncExternalStore,
            t.useRef,
            t.useEffect,
            t.useMemo,
            t.useDebugValue);
    });
n((e, t) => {
    t.exports = al();
})();
function ol(e) {
    e();
}
function sl() {
    let e = null,
        t = null;
    return {
        clear() {
            ((e = null), (t = null));
        },
        notify() {
            ol(() => {
                let t = e;
                for (; t;) (t.callback(), (t = t.next));
            });
        },
        get() {
            let t = [],
                n = e;
            for (; n;) (t.push(n), (n = n.next));
            return t;
        },
        subscribe(n) {
            let r = !0,
                i = (t = { callback: n, next: null, prev: t });
            return (
                i.prev ? (i.prev.next = i) : (e = i),
                function () {
                    r &&
                        e !== null &&
                        ((r = !1),
                        i.next ? (i.next.prev = i.prev) : (t = i.prev),
                        i.prev ? (i.prev.next = i.next) : (e = i.next));
                }
            );
        },
    };
}
var cl = { notify() {}, get: () => [] };
function ll(e, t) {
    let n,
        r = cl,
        i = 0,
        a = !1;
    function o(e) {
        u();
        let t = r.subscribe(e),
            n = !1;
        return () => {
            n || ((n = !0), t(), d());
        };
    }
    function s() {
        r.notify();
    }
    function c() {
        m.onStateChange && m.onStateChange();
    }
    function l() {
        return a;
    }
    function u() {
        (i++, n || ((n = t ? t.addNestedSub(c) : e.subscribe(c)), (r = sl())));
    }
    function d() {
        (i--, n && i === 0 && (n(), (n = void 0), r.clear(), (r = cl)));
    }
    function f() {
        a || ((a = !0), u());
    }
    function p() {
        a && ((a = !1), d());
    }
    let m = {
        addNestedSub: o,
        notifyNestedSubs: s,
        handleChangeWrapper: c,
        isSubscribed: l,
        trySubscribe: f,
        tryUnsubscribe: p,
        getListeners: () => r,
    };
    return m;
}
var ul =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
    dl = typeof navigator < `u` && navigator.product === `ReactNative`,
    fl = ul || dl ? j.useLayoutEffect : j.useEffect;
function pl(e, t) {
    return e === t ? e !== 0 || t !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function ml(e, t) {
    if (pl(e, t)) return !0;
    if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
    let n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (let r = 0; r < n.length; r++)
        if (
            !Object.prototype.hasOwnProperty.call(t, n[r]) ||
            !pl(e[n[r]], t[n[r]])
        )
            return !1;
    return !0;
}
var hl = Symbol.for(`react-redux-context`),
    gl = typeof globalThis < `u` ? globalThis : {};
function _l() {
    if (!j.createContext) return {};
    let e = (gl[hl] ??= new Map()),
        t = e.get(j.createContext);
    return (t || ((t = j.createContext(null)), e.set(j.createContext, t)), t);
}
var vl = _l();
function yl(e) {
    let { children: t, context: n, serverState: r, store: i } = e,
        a = j.useMemo(() => {
            let e = ll(i);
            return {
                store: i,
                subscription: e,
                getServerState: r == null ? void 0 : () => r,
            };
        }, [i, r]),
        o = j.useMemo(() => i.getState(), [i]);
    fl(() => {
        let { subscription: e } = a;
        return (
            (e.onStateChange = e.notifyNestedSubs),
            e.trySubscribe(),
            o !== i.getState() && e.notifyNestedSubs(),
            () => {
                (e.tryUnsubscribe(), (e.onStateChange = void 0));
            }
        );
    }, [a, o]);
    let s = n || vl;
    return j.createElement(s.Provider, { value: a }, t);
}
var bl = new Set([
    `axisLine`,
    `tickLine`,
    `activeBar`,
    `activeDot`,
    `activeLabel`,
    `activeShape`,
    `allowEscapeViewBox`,
    `background`,
    `cursor`,
    `dot`,
    `label`,
    `line`,
    `margin`,
    `padding`,
    `position`,
    `shape`,
    `style`,
    `tick`,
    `wrapperStyle`,
    `radius`,
    `throttledEvents`,
]);
function xl(e, t) {
    return e == null && t == null
        ? !0
        : typeof e == `number` && typeof t == `number`
          ? e === t || (e !== e && t !== t)
          : e === t;
}
function Sl(e, t) {
    for (var n of new Set([...Object.keys(e), ...Object.keys(t)]))
        if (bl.has(n)) {
            if (e[n] == null && t[n] == null) continue;
            if (!ml(e[n], t[n])) return !1;
        } else if (!xl(e[n], t[n])) return !1;
    return !0;
}
function Cl() {
    return (
        (Cl = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Cl.apply(null, arguments)
    );
}
function wl(e, t) {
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
function Tl(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? wl(Object(n), !0).forEach(function (t) {
                  El(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : wl(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function El(e, t, n) {
    return (
        (t = Dl(t)) in e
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
function Dl(e) {
    var t = Ol(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Ol(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function kl(e) {
    return Array.isArray(e) && jn(e[0]) && jn(e[1]) ? e.join(` ~ `) : e;
}
var Al = {
    separator: ` : `,
    contentStyle: {
        margin: 0,
        padding: 10,
        backgroundColor: `#fff`,
        border: `1px solid #ccc`,
        whiteSpace: `nowrap`,
    },
    itemStyle: {
        display: `block`,
        paddingTop: 4,
        paddingBottom: 4,
        color: `#000`,
    },
    labelStyle: {},
    accessibilityLayer: !1,
};
function jl(e, t) {
    return t == null ? e : _e(e, t);
}
var Ml = (e) => {
        var {
                separator: t = Al.separator,
                contentStyle: n,
                itemStyle: r,
                labelStyle: i = Al.labelStyle,
                payload: a,
                formatter: o,
                itemSorter: s,
                wrapperClassName: c,
                labelClassName: l,
                label: u,
                labelFormatter: d,
                accessibilityLayer: f = Al.accessibilityLayer,
            } = e,
            p = () => {
                if (a && a.length) {
                    var e = { padding: 0, margin: 0 },
                        n = jl(a, s).map((e, n) => {
                            if (e.type === `none`) return null;
                            var i = e.formatter || o || kl,
                                { value: s, name: c } = e,
                                l = s,
                                u = c;
                            if (i) {
                                var d = i(s, c, e, n, a);
                                if (Array.isArray(d)) [l, u] = d;
                                else if (d != null) l = d;
                                else return null;
                            }
                            var f = Tl(
                                Tl({}, Al.itemStyle),
                                {},
                                { color: e.color || Al.itemStyle.color },
                                r,
                            );
                            return j.createElement(
                                `li`,
                                {
                                    className: `recharts-tooltip-item`,
                                    key: `tooltip-item-${n}`,
                                    style: f,
                                },
                                jn(u)
                                    ? j.createElement(
                                          `span`,
                                          {
                                              className: `recharts-tooltip-item-name`,
                                          },
                                          u,
                                      )
                                    : null,
                                jn(u)
                                    ? j.createElement(
                                          `span`,
                                          {
                                              className: `recharts-tooltip-item-separator`,
                                          },
                                          t,
                                      )
                                    : null,
                                j.createElement(
                                    `span`,
                                    {
                                        className: `recharts-tooltip-item-value`,
                                    },
                                    l,
                                ),
                                j.createElement(
                                    `span`,
                                    { className: `recharts-tooltip-item-unit` },
                                    e.unit || ``,
                                ),
                            );
                        });
                    return j.createElement(
                        `ul`,
                        { className: `recharts-tooltip-item-list`, style: e },
                        n,
                    );
                }
                return null;
            },
            m = Tl(Tl({}, Al.contentStyle), n),
            h = Tl({ margin: 0 }, i),
            g = !F(u),
            _ = g ? u : ``,
            v = S(`recharts-default-tooltip`, c),
            y = S(`recharts-tooltip-label`, l);
        g && d && a != null && (_ = d(u, a));
        var b = f ? { role: `status`, 'aria-live': `assertive` } : {};
        return j.createElement(
            `div`,
            Cl({ className: v, style: m }, b),
            j.createElement(
                `p`,
                { className: y, style: h },
                j.isValidElement(_) ? _ : `${_}`,
            ),
            p(),
        );
    },
    Nl = `recharts-tooltip-wrapper`,
    Pl = { visibility: `hidden` };
function Fl(e) {
    var { coordinate: t, translateX: n, translateY: r } = e;
    return S(Nl, {
        [`${Nl}-right`]: P(n) && t && P(t.x) && n >= t.x,
        [`${Nl}-left`]: P(n) && t && P(t.x) && n < t.x,
        [`${Nl}-bottom`]: P(r) && t && P(t.y) && r >= t.y,
        [`${Nl}-top`]: P(r) && t && P(t.y) && r < t.y,
    });
}
function Il(e) {
    var {
        allowEscapeViewBox: t,
        coordinate: n,
        key: r,
        offset: i,
        position: a,
        reverseDirection: o,
        tooltipDimension: s,
        viewBox: c,
        viewBoxDimension: l,
    } = e;
    if (a && P(a[r])) return a[r];
    var u = n[r] - s - (i > 0 ? i : 0),
        d = n[r] + i;
    if (t[r]) return o[r] ? u : d;
    var f = c[r];
    return f == null
        ? 0
        : o[r]
          ? Math.max(u < f ? d : u, f)
          : l == null
            ? 0
            : d + s > f + l
              ? Math.max(u, f)
              : Math.max(d, f);
}
function Ll(e) {
    var { translateX: t, translateY: n, useTranslate3d: r } = e;
    return {
        transform: r
            ? `translate3d(${t}px, ${n}px, 0)`
            : `translate(${t}px, ${n}px)`,
    };
}
function Rl(e) {
    var {
            allowEscapeViewBox: t,
            coordinate: n,
            offsetTop: r,
            offsetLeft: i,
            position: a,
            reverseDirection: o,
            tooltipBox: s,
            useTranslate3d: c,
            viewBox: l,
        } = e,
        u,
        d,
        f;
    return (
        s.height > 0 && s.width > 0 && n
            ? ((d = Il({
                  allowEscapeViewBox: t,
                  coordinate: n,
                  key: `x`,
                  offset: i,
                  position: a,
                  reverseDirection: o,
                  tooltipDimension: s.width,
                  viewBox: l,
                  viewBoxDimension: l.width,
              })),
              (f = Il({
                  allowEscapeViewBox: t,
                  coordinate: n,
                  key: `y`,
                  offset: r,
                  position: a,
                  reverseDirection: o,
                  tooltipDimension: s.height,
                  viewBox: l,
                  viewBoxDimension: l.height,
              })),
              (u = Ll({ translateX: d, translateY: f, useTranslate3d: c })))
            : (u = Pl),
        {
            cssProperties: u,
            cssClasses: Fl({ translateX: d, translateY: f, coordinate: n }),
        }
    );
}
var zl = {
    devToolsEnabled: !0,
    isSsr: !(
        typeof window < `u` &&
        window.document &&
        window.document.createElement &&
        window.setTimeout
    ),
};
function Bl() {
    var [e, t] = (0, j.useState)(() =>
        zl.isSsr || !window.matchMedia
            ? !1
            : window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    );
    return (
        (0, j.useEffect)(() => {
            if (window.matchMedia) {
                var e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
                    n = () => {
                        t(e.matches);
                    };
                return (
                    e.addEventListener(`change`, n),
                    () => {
                        e.removeEventListener(`change`, n);
                    }
                );
            }
        }, []),
        e
    );
}
function Vl(e, t) {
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
function Hl(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Vl(Object(n), !0).forEach(function (t) {
                  Ul(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Vl(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Ul(e, t, n) {
    return (
        (t = Wl(t)) in e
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
function Wl(e) {
    var t = Gl(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Gl(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Kl(e) {
    if (
        !(e.prefersReducedMotion && e.isAnimationActive === `auto`) &&
        e.isAnimationActive &&
        e.active
    )
        return `transform ${e.animationDuration}ms ${e.animationEasing}`;
}
function ql(e) {
    var t = Bl(),
        [n, r] = j.useState(() => ({
            dismissed: !1,
            dismissedAtCoordinate: { x: 0, y: 0 },
        }));
    (j.useEffect(() => {
        var t = (t) => {
            t.key === `Escape` &&
                r({
                    dismissed: !0,
                    dismissedAtCoordinate: {
                        x: e.coordinate?.x ?? 0,
                        y: e.coordinate?.y ?? 0,
                    },
                });
        };
        return (
            document.addEventListener(`keydown`, t),
            () => {
                document.removeEventListener(`keydown`, t);
            }
        );
    }, [e.coordinate?.x, e.coordinate?.y]),
        n.dismissed &&
            ((e.coordinate?.x ?? 0) !== n.dismissedAtCoordinate.x ||
                (e.coordinate?.y ?? 0) !== n.dismissedAtCoordinate.y) &&
            r(Hl(Hl({}, n), {}, { dismissed: !1 })));
    var { cssClasses: i, cssProperties: a } = Rl({
            allowEscapeViewBox: e.allowEscapeViewBox,
            coordinate: e.coordinate,
            offsetLeft: typeof e.offset == `number` ? e.offset : e.offset.x,
            offsetTop: typeof e.offset == `number` ? e.offset : e.offset.y,
            position: e.position,
            reverseDirection: e.reverseDirection,
            tooltipBox: {
                height: e.lastBoundingBox.height,
                width: e.lastBoundingBox.width,
            },
            useTranslate3d: e.useTranslate3d,
            viewBox: e.viewBox,
        }),
        o = Hl(
            Hl(
                {},
                e.hasPortalFromProps
                    ? {}
                    : Hl(
                          Hl(
                              {
                                  transition: Kl({
                                      prefersReducedMotion: t,
                                      isAnimationActive: e.isAnimationActive,
                                      active: e.active,
                                      animationDuration: e.animationDuration,
                                      animationEasing: e.animationEasing,
                                  }),
                              },
                              a,
                          ),
                          {},
                          {
                              pointerEvents: `none`,
                              position: `absolute`,
                              top: 0,
                              left: 0,
                          },
                      ),
            ),
            {},
            {
                visibility:
                    !n.dismissed && e.active && e.hasPayload
                        ? `visible`
                        : `hidden`,
            },
            e.wrapperStyle,
        );
    return j.createElement(
        `div`,
        {
            xmlns: `http://www.w3.org/1999/xhtml`,
            tabIndex: -1,
            className: i,
            style: o,
            ref: e.innerRef,
        },
        e.children,
    );
}
var Jl = j.memo(ql),
    Yl = () => L((e) => e.rootProps.accessibilityLayer) ?? !0;
function Xl() {
    return (
        (Xl = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Xl.apply(null, arguments)
    );
}
function Zl(e, t) {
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
function Ql(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Zl(Object(n), !0).forEach(function (t) {
                  $l(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Zl(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function $l(e, t, n) {
    return (
        (t = eu(t)) in e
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
function eu(e) {
    var t = tu(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function tu(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var nu = {
        curveBasisClosed: Vt,
        curveBasisOpen: Ut,
        curveBasis: zt,
        curveBumpX: ht,
        curveBumpY: gt,
        curveLinearClosed: en,
        curveLinear: st,
        curveMonotoneX: ln,
        curveMonotoneY: un,
        curveNatural: pn,
        curveStep: hn,
        curveStepAfter: _n,
        curveStepBefore: gn,
    },
    ru = (e) => B(e.x) && B(e.y),
    iu = (e) => e.base != null && ru(e.base) && ru(e),
    au = (e) => e.x,
    ou = (e) => e.y,
    su = (e, t) => {
        if (typeof e == `function`) return e;
        var n = `curve${Rn(e)}`;
        if ((n === `curveMonotone` || n === `curveBump`) && t) {
            var r = nu[`${n}${t === `vertical` ? `Y` : `X`}`];
            if (r) return r;
        }
        return nu[n] || st;
    },
    cu = { connectNulls: !1, type: `linear` },
    lu = (e) => {
        var {
                type: t = cu.type,
                points: n = [],
                baseLine: r,
                layout: i,
                connectNulls: a = cu.connectNulls,
            } = e,
            o = su(t, i),
            s = a ? n.filter(ru) : n;
        if (Array.isArray(r)) {
            var c,
                l = n.map((e, t) => Ql(Ql({}, e), {}, { base: r[t] }));
            return (
                (c =
                    i === `vertical`
                        ? dt()
                              .y(ou)
                              .x1(au)
                              .x0((e) => e.base.x)
                        : dt()
                              .x(au)
                              .y1(ou)
                              .y0((e) => e.base.y)),
                c.defined(iu).curve(o)(a ? l.filter(iu) : l)
            );
        }
        return (
            i === `vertical` && P(r)
                ? dt().y(ou).x1(au).x0(r)
                : P(r)
                  ? dt().x(au).y1(ou).y0(r)
                  : ut().x(au).y(ou)
        )
            .defined(ru)
            .curve(o)(s);
    },
    uu = (e) => {
        var { className: t, points: n, path: r, pathRef: i } = e,
            a = Qs();
        if ((!n || !n.length) && !r) return null;
        var o = {
                type: e.type,
                points: e.points,
                baseLine: e.baseLine,
                layout: e.layout || a,
                connectNulls: e.connectNulls,
            },
            s = n && n.length ? lu(o) : r;
        return j.createElement(
            `path`,
            Xl({}, Oe(e), Hn(e), {
                className: S(`recharts-curve`, t),
                d: s === null ? void 0 : s,
                ref: i,
            }),
        );
    },
    du = [`x`, `y`, `top`, `left`, `width`, `height`, `className`];
function fu() {
    return (
        (fu = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        fu.apply(null, arguments)
    );
}
function pu(e, t) {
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
function mu(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? pu(Object(n), !0).forEach(function (t) {
                  hu(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : pu(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function hu(e, t, n) {
    return (
        (t = gu(t)) in e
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
function gu(e) {
    var t = _u(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function _u(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function vu(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = yu(e, t);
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
function yu(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var bu = (e, t, n, r, i, a) => `M${e},${i}v${r}M${a},${t}h${n}`,
    xu = (e) => {
        var {
                x: t = 0,
                y: n = 0,
                top: r = 0,
                left: i = 0,
                width: a = 0,
                height: o = 0,
                className: s,
            } = e,
            c = vu(e, du),
            l = mu({ x: t, y: n, top: r, left: i, width: a, height: o }, c);
        return !P(t) || !P(n) || !P(a) || !P(o) || !P(r) || !P(i)
            ? null
            : j.createElement(
                  `path`,
                  fu({}, Ae(l), {
                      className: S(`recharts-cross`, s),
                      d: bu(t, n, a, o, r, i),
                  }),
              );
    };
function Su(e, t, n, r) {
    var i = r / 2;
    return {
        stroke: `none`,
        fill: `#ccc`,
        x: e === `horizontal` ? t.x - i : n.left + 0.5,
        y: e === `horizontal` ? n.top + 0.5 : t.y - i,
        width: e === `horizontal` ? r : n.width - 1,
        height: e === `horizontal` ? n.height - 1 : r,
    };
}
function Cu(e, t) {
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
function wu(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Cu(Object(n), !0).forEach(function (t) {
                  Tu(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Cu(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Tu(e, t, n) {
    return (
        (t = Eu(t)) in e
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
function Eu(e) {
    var t = Du(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Du(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Ou = (e) => e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`),
    ku = (e, t, n) => e.map((e) => `${Ou(e)} ${t}ms ${n}`).join(`,`),
    Au = (e, t) =>
        [Object.keys(e), Object.keys(t)].reduce((e, t) =>
            e.filter((e) => t.includes(e)),
        ),
    ju = (e, t) =>
        Object.keys(t).reduce(
            (n, r) => wu(wu({}, n), {}, { [r]: e(r, t[r]) }),
            {},
        );
function Mu(e, t) {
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
function W(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Mu(Object(n), !0).forEach(function (t) {
                  Nu(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Mu(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Nu(e, t, n) {
    return (
        (t = Pu(t)) in e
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
function Pu(e) {
    var t = Fu(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Fu(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Iu = (e, t, n) => e + (t - e) * n,
    Lu = (e) => {
        var { from: t, to: n } = e;
        return t !== n;
    },
    Ru = (e, t, n) => {
        var r = ju((t, n) => {
            if (Lu(n)) {
                var [r, i] = e(n.from, n.to, n.velocity);
                return W(W({}, n), {}, { from: r, velocity: i });
            }
            return n;
        }, t);
        return n < 1
            ? ju(
                  (e, t) =>
                      Lu(t) && r[e] != null
                          ? W(
                                W({}, t),
                                {},
                                {
                                    velocity: Iu(t.velocity, r[e].velocity, n),
                                    from: Iu(t.from, r[e].from, n),
                                },
                            )
                          : t,
                  t,
              )
            : Ru(e, r, n - 1);
    };
function zu(e, t, n, r, i, a) {
    var o,
        s = r.reduce(
            (n, r) =>
                W(W({}, n), {}, { [r]: { from: e[r], velocity: 0, to: t[r] } }),
            {},
        ),
        c = () => ju((e, t) => t.from, s),
        l = () => !Object.values(s).filter(Lu).length,
        u = null,
        d = (r) => {
            o ||= r;
            var f = (r - o) / n.dt;
            ((s = Ru(n, s, f)),
                i(W(W(W({}, e), t), c())),
                (o = r),
                l() || (u = a.setTimeout(d)));
        };
    return () => (
        (u = a.setTimeout(d)),
        () => {
            var e;
            (e = u) == null || e();
        }
    );
}
function Bu(e, t, n, r, i, a, o) {
    var s = null,
        c = i.reduce((n, r) => {
            var i = e[r],
                a = t[r];
            return i == null || a == null
                ? n
                : W(W({}, n), {}, { [r]: [i, a] });
        }, {}),
        l,
        u = (i) => {
            l ||= i;
            var d = (i - l) / r,
                f = ju((e, t) => Iu(...t, n(d)), c);
            if ((a(W(W(W({}, e), t), f)), d < 1)) s = o.setTimeout(u);
            else {
                var p = ju((e, t) => Iu(...t, n(1)), c);
                a(W(W(W({}, e), t), p));
            }
        };
    return () => (
        (s = o.setTimeout(u)),
        () => {
            var e;
            (e = s) == null || e();
        }
    );
}
var Vu = (e, t, n, r, i, a) => {
        var o = Au(e, t);
        return n == null
            ? () => (i(W(W({}, e), t)), () => {})
            : n.isStepper === !0
              ? zu(e, t, n, o, i, a)
              : Bu(e, t, n, r, o, i, a);
    },
    Hu = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1],
    Uu = (e, t) => e.map((e, n) => e * t ** n).reduce((e, t) => e + t),
    Wu = (e, t) => (n) => Uu(Hu(e, t), n),
    Gu = (e, t) => (n) =>
        Uu(
            [
                ...Hu(e, t)
                    .map((e, t) => e * t)
                    .slice(1),
                0,
            ],
            n,
        ),
    Ku = (e) => {
        var t,
            n = e.split(`(`);
        if (n.length !== 2 || n[0] !== `cubic-bezier`) return null;
        var r =
            (t = n[1]) == null || (t = t.split(`)`)[0]) == null
                ? void 0
                : t.split(`,`);
        if (r == null || r.length !== 4) return null;
        var i = r.map((e) => parseFloat(e));
        return [i[0], i[1], i[2], i[3]];
    },
    qu = function () {
        var e = [...arguments];
        if (e.length === 1)
            switch (e[0]) {
                case `linear`:
                    return [0, 0, 1, 1];
                case `ease`:
                    return [0.25, 0.1, 0.25, 1];
                case `ease-in`:
                    return [0.42, 0, 1, 1];
                case `ease-out`:
                    return [0.42, 0, 0.58, 1];
                case `ease-in-out`:
                    return [0, 0, 0.58, 1];
                default:
                    var t = Ku(e[0]);
                    if (t) return t;
            }
        return e.length === 4 ? e : [0, 0, 1, 1];
    },
    Ju = (e, t, n, r) => {
        var i = Wu(e, n),
            a = Wu(t, r),
            o = Gu(e, n),
            s = (e) => (e > 1 ? 1 : e < 0 ? 0 : e),
            c = (e) => {
                for (var t = e > 1 ? 1 : e, n = t, r = 0; r < 8; ++r) {
                    var c = i(n) - t,
                        l = o(n);
                    if (Math.abs(c - t) < 1e-4 || l < 1e-4) return a(n);
                    n = s(n - c / l);
                }
                return a(n);
            };
        return ((c.isStepper = !1), c);
    },
    Yu = function () {
        return Ju(...qu(...arguments));
    },
    Xu = function () {
        var {
                stiff: e = 100,
                damping: t = 8,
                dt: n = 17,
            } = arguments.length > 0 && arguments[0] !== void 0
                ? arguments[0]
                : {},
            r = (r, i, a) => {
                var o = a + ((-(r - i) * e - a * t) * n) / 1e3,
                    s = (a * n) / 1e3 + r;
                return Math.abs(s - i) < 1e-4 && Math.abs(o) < 1e-4
                    ? [i, 0]
                    : [s, o];
            };
        return ((r.isStepper = !0), (r.dt = n), r);
    },
    Zu = (e) => {
        if (typeof e == `string`)
            switch (e) {
                case `ease`:
                case `ease-in-out`:
                case `ease-out`:
                case `ease-in`:
                case `linear`:
                    return Yu(e);
                case `spring`:
                    return Xu();
                default:
                    if (e.split(`(`)[0] === `cubic-bezier`) return Yu(e);
            }
        return typeof e == `function` ? e : null;
    };
function Qu(e) {
    var t,
        n = () => null,
        r = !1,
        i = null,
        a = (o) => {
            if (!r) {
                if (Array.isArray(o)) {
                    if (!o.length) return;
                    var [s, ...c] = o;
                    if (typeof s == `number`) {
                        i = e.setTimeout(a.bind(null, c), s);
                        return;
                    }
                    (a(s), (i = e.setTimeout(a.bind(null, c))));
                } else
                    (typeof o == `string` && ((t = o), n(t)),
                        typeof o == `object` && ((t = o), n(t)),
                        typeof o == `function` && o());
            }
        };
    return {
        stop: () => {
            r = !0;
        },
        start: (e) => {
            ((r = !1), (i &&= (i(), null)), a(e));
        },
        subscribe: (e) => (
            (n = e),
            () => {
                n = () => null;
            }
        ),
        getTimeoutController: () => e,
    };
}
var $u = class {
    setTimeout(e) {
        var t =
                arguments.length > 1 && arguments[1] !== void 0
                    ? arguments[1]
                    : 0,
            n = performance.now(),
            r = null,
            i = (a) => {
                a - n >= t
                    ? e(a)
                    : typeof requestAnimationFrame == `function` &&
                      (r = requestAnimationFrame(i));
            };
        return (
            (r = requestAnimationFrame(i)),
            () => {
                r != null && cancelAnimationFrame(r);
            }
        );
    }
};
function ed() {
    return Qu(new $u());
}
var td = (0, j.createContext)(ed);
function nd(e, t) {
    var n = (0, j.useContext)(td);
    return (0, j.useMemo)(() => t ?? n(e), [e, t, n]);
}
var rd = {
        begin: 0,
        duration: 1e3,
        easing: `ease`,
        isActive: !0,
        canBegin: !0,
        onAnimationEnd: () => {},
        onAnimationStart: () => {},
    },
    id = { t: 0 },
    ad = { t: 1 };
function od(e) {
    var t = Xn(e, rd),
        {
            isActive: n,
            canBegin: r,
            duration: i,
            easing: a,
            begin: o,
            onAnimationEnd: s,
            onAnimationStart: c,
            children: l,
        } = t,
        u = Bl(),
        d = n === `auto` ? !zl.isSsr && !u : n,
        f = nd(t.animationId, t.animationManager),
        [p, m] = (0, j.useState)(d ? id : ad),
        h = (0, j.useRef)(null);
    return (
        (0, j.useEffect)(() => {
            d || m(ad);
        }, [d]),
        (0, j.useEffect)(() => {
            if (!d || !r) return Bn;
            var e = Vu(id, ad, Zu(a), i, m, f.getTimeoutController());
            return (
                f.start([
                    c,
                    o,
                    () => {
                        h.current = e();
                    },
                    i,
                    s,
                ]),
                () => {
                    (f.stop(), h.current && h.current(), s());
                }
            );
        }, [d, r, i, a, o, c, s, f]),
        l(p.t)
    );
}
function sd(e) {
    var t =
            arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : `animation-`,
        n = (0, j.useRef)(Nn(t)),
        r = (0, j.useRef)(e);
    return (
        r.current !== e && ((n.current = Nn(t)), (r.current = e)), n.current
    );
}
var cd = [`radius`],
    ld = [`radius`],
    ud,
    dd,
    fd,
    pd,
    md,
    hd,
    gd,
    _d,
    vd,
    yd;
function bd(e, t) {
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
function xd(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? bd(Object(n), !0).forEach(function (t) {
                  Sd(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : bd(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Sd(e, t, n) {
    return (
        (t = Cd(t)) in e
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
function Cd(e) {
    var t = wd(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function wd(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Td() {
    return (
        (Td = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Td.apply(null, arguments)
    );
}
function Ed(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Dd(e, t);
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
function Dd(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function Od(e, t) {
    return (
        (t ||= e.slice(0)),
        Object.freeze(
            Object.defineProperties(e, { raw: { value: Object.freeze(t) } }),
        )
    );
}
var kd = (e, t, n, r, i) => {
        var a = Dn(n),
            o = Dn(r),
            s = Math.min(Math.abs(a) / 2, Math.abs(o) / 2),
            c = o >= 0 ? 1 : -1,
            l = a >= 0 ? 1 : -1,
            u = +((o >= 0 && a >= 0) || (o < 0 && a < 0)),
            d;
        if (s > 0 && Array.isArray(i)) {
            for (var f = [0, 0, 0, 0], p = 0, m = 4; p < m; p++) {
                var h = i[p] ?? 0;
                f[p] = h > s ? s : h;
            }
            ((d = N((ud ||= Od([`M`, `,`, ``])), e, t + c * f[0])),
                f[0] > 0 &&
                    (d += N(
                        (dd ||= Od([`A `, `,`, `,0,0,`, `,`, `,`, ``])),
                        f[0],
                        f[0],
                        u,
                        e + l * f[0],
                        t,
                    )),
                (d += N((fd ||= Od([`L `, `,`, ``])), e + n - l * f[1], t)),
                f[1] > 0 &&
                    (d += N(
                        (pd ||= Od([
                            `A `,
                            `,`,
                            `,0,0,`,
                            `,
        `,
                            `,`,
                            ``,
                        ])),
                        f[1],
                        f[1],
                        u,
                        e + n,
                        t + c * f[1],
                    )),
                (d += N((md ||= Od([`L `, `,`, ``])), e + n, t + r - c * f[2])),
                f[2] > 0 &&
                    (d += N(
                        (hd ||= Od([
                            `A `,
                            `,`,
                            `,0,0,`,
                            `,
        `,
                            `,`,
                            ``,
                        ])),
                        f[2],
                        f[2],
                        u,
                        e + n - l * f[2],
                        t + r,
                    )),
                (d += N((gd ||= Od([`L `, `,`, ``])), e + l * f[3], t + r)),
                f[3] > 0 &&
                    (d += N(
                        (_d ||= Od([
                            `A `,
                            `,`,
                            `,0,0,`,
                            `,
        `,
                            `,`,
                            ``,
                        ])),
                        f[3],
                        f[3],
                        u,
                        e,
                        t + r - c * f[3],
                    )),
                (d += `Z`));
        } else if (s > 0 && i === +i && i > 0) {
            var g = Math.min(s, i);
            d = N(
                (vd ||= Od(
                    `M .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,. Z`.split(`.`),
                )),
                e,
                t + c * g,
                g,
                g,
                u,
                e + l * g,
                t,
                e + n - l * g,
                t,
                g,
                g,
                u,
                e + n,
                t + c * g,
                e + n,
                t + r - c * g,
                g,
                g,
                u,
                e + n - l * g,
                t + r,
                e + l * g,
                t + r,
                g,
                g,
                u,
                e,
                t + r - c * g,
            );
        } else
            d = N(
                (yd ||= Od([`M `, `,`, ` h `, ` v `, ` h `, ` Z`])),
                e,
                t,
                n,
                r,
                -n,
            );
        return d;
    },
    Ad = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        radius: 0,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
    },
    jd = (e) => {
        var t = Xn(e, Ad),
            n = (0, j.useRef)(null),
            [r, i] = (0, j.useState)(-1);
        (0, j.useEffect)(() => {
            if (n.current && n.current.getTotalLength)
                try {
                    var e = n.current.getTotalLength();
                    e && i(e);
                } catch {}
        }, []);
        var { x: a, y: o, width: s, height: c, radius: l, className: u } = t,
            {
                animationEasing: d,
                animationDuration: f,
                animationBegin: p,
                isAnimationActive: m,
                isUpdateAnimationActive: h,
            } = t,
            g = (0, j.useRef)(s),
            _ = (0, j.useRef)(c),
            v = (0, j.useRef)(a),
            y = (0, j.useRef)(o),
            b = sd(
                (0, j.useMemo)(
                    () => ({ x: a, y: o, width: s, height: c, radius: l }),
                    [a, o, s, c, l],
                ),
                `rectangle-`,
            );
        if (a !== +a || o !== +o || s !== +s || c !== +c || s === 0 || c === 0)
            return null;
        var x = S(`recharts-rectangle`, u);
        if (!h) {
            var C = Ae(t),
                { radius: w } = C,
                T = Ed(C, cd);
            return j.createElement(
                `path`,
                Td({}, T, {
                    x: Dn(a),
                    y: Dn(o),
                    width: Dn(s),
                    height: Dn(c),
                    radius: typeof l == `number` ? l : void 0,
                    className: x,
                    d: kd(a, o, s, c, l),
                }),
            );
        }
        var E = g.current,
            D = _.current,
            O = v.current,
            k = y.current,
            ee = `0px ${r === -1 ? 1 : r}px`,
            te = `${r}px ${r}px`,
            ne = ku(
                [`strokeDasharray`],
                f,
                typeof d == `string` ? d : Ad.animationEasing,
            );
        return j.createElement(
            od,
            {
                animationId: b,
                key: b,
                canBegin: r > 0,
                duration: f,
                easing: d,
                isActive: h,
                begin: p,
            },
            (e) => {
                var r = In(E, s, e),
                    i = In(D, c, e),
                    u = In(O, a, e),
                    d = In(k, o, e);
                n.current &&
                    ((g.current = r),
                    (_.current = i),
                    (v.current = u),
                    (y.current = d));
                var f = m
                        ? e > 0
                            ? { transition: ne, strokeDasharray: te }
                            : { strokeDasharray: ee }
                        : { strokeDasharray: te },
                    p = Ae(t),
                    { radius: h } = p,
                    b = Ed(p, ld);
                return j.createElement(
                    `path`,
                    Td({}, b, {
                        radius: typeof l == `number` ? l : void 0,
                        className: x,
                        d: kd(u, d, r, i, l),
                        ref: n,
                        style: xd(xd({}, f), t.style),
                    }),
                );
            },
        );
    };
function Md(e, t) {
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
function Nd(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Md(Object(n), !0).forEach(function (t) {
                  Pd(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Md(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Pd(e, t, n) {
    return (
        (t = Fd(t)) in e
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
function Fd(e) {
    var t = Id(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Id(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Ld = Math.PI / 180,
    Rd = (e) => (e * 180) / Math.PI,
    zd = (e, t, n, r) => ({
        x: e + Math.cos(-Ld * r) * n,
        y: t + Math.sin(-Ld * r) * n,
    }),
    Bd = function (e, t) {
        var n =
            arguments.length > 2 && arguments[2] !== void 0
                ? arguments[2]
                : {
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                      width: 0,
                      height: 0,
                      brushBottom: 0,
                  };
        return (
            Math.min(
                Math.abs(e - (n.left || 0) - (n.right || 0)),
                Math.abs(t - (n.top || 0) - (n.bottom || 0)),
            ) / 2
        );
    },
    Vd = (e, t) => {
        var { x: n, y: r } = e,
            { x: i, y: a } = t;
        return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
    },
    Hd = (e, t) => {
        var { x: n, y: r } = e,
            { cx: i, cy: a } = t,
            o = Vd({ x: n, y: r }, { x: i, y: a });
        if (o <= 0) return { radius: o, angle: 0 };
        var s = (n - i) / o,
            c = Math.acos(s);
        return (
            r > a && (c = 2 * Math.PI - c),
            { radius: o, angle: Rd(c), angleInRadian: c }
        );
    },
    Ud = (e) => {
        var { startAngle: t, endAngle: n } = e,
            r = Math.floor(t / 360),
            i = Math.floor(n / 360),
            a = Math.min(r, i);
        return { startAngle: t - a * 360, endAngle: n - a * 360 };
    },
    Wd = (e, t) => {
        var { startAngle: n, endAngle: r } = t,
            i = Math.floor(n / 360),
            a = Math.floor(r / 360);
        return e + Math.min(i, a) * 360;
    },
    Gd = (e, t) => {
        var { relativeX: n, relativeY: r } = e,
            { radius: i, angle: a } = Hd({ x: n, y: r }, t),
            { innerRadius: o, outerRadius: s } = t;
        if (i < o || i > s || i === 0) return null;
        var { startAngle: c, endAngle: l } = Ud(t),
            u = a,
            d;
        if (c <= l) {
            for (; u > l;) u -= 360;
            for (; u < c;) u += 360;
            d = u >= c && u <= l;
        } else {
            for (; u > c;) u -= 360;
            for (; u < l;) u += 360;
            d = u >= l && u <= c;
        }
        return d ? Nd(Nd({}, t), {}, { radius: i, angle: Wd(u, t) }) : null;
    };
function Kd(e) {
    var { cx: t, cy: n, radius: r, startAngle: i, endAngle: a } = e;
    return {
        points: [zd(t, n, r, i), zd(t, n, r, a)],
        cx: t,
        cy: n,
        radius: r,
        startAngle: i,
        endAngle: a,
    };
}
var qd, Jd, Yd, Xd, Zd, Qd, $d;
function ef() {
    return (
        (ef = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        ef.apply(null, arguments)
    );
}
function tf(e, t) {
    return (
        (t ||= e.slice(0)),
        Object.freeze(
            Object.defineProperties(e, { raw: { value: Object.freeze(t) } }),
        )
    );
}
var nf = (e, t) => On(t - e) * Math.min(Math.abs(t - e), 359.999),
    rf = (e) => {
        var {
                cx: t,
                cy: n,
                radius: r,
                angle: i,
                sign: a,
                isExternal: o,
                cornerRadius: s,
                cornerIsExternal: c,
            } = e,
            l = s * (o ? 1 : -1) + r,
            u = Math.asin(s / l) / Ld,
            d = c ? i : i + a * u,
            f = zd(t, n, l, d),
            p = zd(t, n, r, d),
            m = c ? i - a * u : i;
        return {
            center: f,
            circleTangency: p,
            lineTangency: zd(t, n, l * Math.cos(u * Ld), m),
            theta: u,
        };
    },
    af = (e) => {
        var {
                cx: t,
                cy: n,
                innerRadius: r,
                outerRadius: i,
                startAngle: a,
                endAngle: o,
            } = e,
            s = nf(a, o),
            c = a + s,
            l = zd(t, n, i, a),
            u = zd(t, n, i, c),
            d = N(
                (qd ||= tf([
                    `M `,
                    `,`,
                    `
    A `,
                    `,`,
                    `,0,
    `,
                    `,`,
                    `,
    `,
                    `,`,
                    `
  `,
                ])),
                l.x,
                l.y,
                i,
                i,
                +(Math.abs(s) > 180),
                +(a > c),
                u.x,
                u.y,
            );
        if (r > 0) {
            var f = zd(t, n, r, a),
                p = zd(t, n, r, c);
            d += N(
                (Jd ||= tf([
                    `L `,
                    `,`,
                    `
            A `,
                    `,`,
                    `,0,
            `,
                    `,`,
                    `,
            `,
                    `,`,
                    ` Z`,
                ])),
                p.x,
                p.y,
                r,
                r,
                +(Math.abs(s) > 180),
                +(a <= c),
                f.x,
                f.y,
            );
        } else d += N((Yd ||= tf([`L `, `,`, ` Z`])), t, n);
        return d;
    },
    of = (e) => {
        var {
                cx: t,
                cy: n,
                innerRadius: r,
                outerRadius: i,
                cornerRadius: a,
                forceCornerRadius: o,
                cornerIsExternal: s,
                startAngle: c,
                endAngle: l,
            } = e,
            u = On(l - c),
            {
                circleTangency: d,
                lineTangency: f,
                theta: p,
            } = rf({
                cx: t,
                cy: n,
                radius: i,
                angle: c,
                sign: u,
                cornerRadius: a,
                cornerIsExternal: s,
            }),
            {
                circleTangency: m,
                lineTangency: h,
                theta: g,
            } = rf({
                cx: t,
                cy: n,
                radius: i,
                angle: l,
                sign: -u,
                cornerRadius: a,
                cornerIsExternal: s,
            }),
            _ = s ? Math.abs(c - l) : Math.abs(c - l) - p - g;
        if (_ < 0)
            return o
                ? N(
                      (Xd ||= tf([
                          `M `,
                          `,`,
                          `
        a`,
                          `,`,
                          `,0,0,1,`,
                          `,0
        a`,
                          `,`,
                          `,0,0,1,`,
                          `,0
      `,
                      ])),
                      f.x,
                      f.y,
                      a,
                      a,
                      a * 2,
                      a,
                      a,
                      -a * 2,
                  )
                : af({
                      cx: t,
                      cy: n,
                      innerRadius: r,
                      outerRadius: i,
                      startAngle: c,
                      endAngle: l,
                  });
        var v = N(
            (Zd ||= tf([
                `M `,
                `,`,
                `
    A`,
                `,`,
                `,0,0,`,
                `,`,
                `,`,
                `
    A`,
                `,`,
                `,0,`,
                `,`,
                `,`,
                `,`,
                `
    A`,
                `,`,
                `,0,0,`,
                `,`,
                `,`,
                `
  `,
            ])),
            f.x,
            f.y,
            a,
            a,
            +(u < 0),
            d.x,
            d.y,
            i,
            i,
            +(_ > 180),
            +(u < 0),
            m.x,
            m.y,
            a,
            a,
            +(u < 0),
            h.x,
            h.y,
        );
        if (r > 0) {
            var {
                    circleTangency: y,
                    lineTangency: b,
                    theta: x,
                } = rf({
                    cx: t,
                    cy: n,
                    radius: r,
                    angle: c,
                    sign: u,
                    isExternal: !0,
                    cornerRadius: a,
                    cornerIsExternal: s,
                }),
                {
                    circleTangency: S,
                    lineTangency: C,
                    theta: w,
                } = rf({
                    cx: t,
                    cy: n,
                    radius: r,
                    angle: l,
                    sign: -u,
                    isExternal: !0,
                    cornerRadius: a,
                    cornerIsExternal: s,
                }),
                T = s ? Math.abs(c - l) : Math.abs(c - l) - x - w;
            if (T < 0 && a === 0) return `${v}L${t},${n}Z`;
            v += N(
                (Qd ||= tf([
                    `L`,
                    `,`,
                    `
      A`,
                    `,`,
                    `,0,0,`,
                    `,`,
                    `,`,
                    `
      A`,
                    `,`,
                    `,0,`,
                    `,`,
                    `,`,
                    `,`,
                    `
      A`,
                    `,`,
                    `,0,0,`,
                    `,`,
                    `,`,
                    `Z`,
                ])),
                C.x,
                C.y,
                a,
                a,
                +(u < 0),
                S.x,
                S.y,
                r,
                r,
                +(T > 180),
                +(u > 0),
                y.x,
                y.y,
                a,
                a,
                +(u < 0),
                b.x,
                b.y,
            );
        } else v += N(($d ||= tf([`L`, `,`, `Z`])), t, n);
        return v;
    },
    sf = {
        cx: 0,
        cy: 0,
        innerRadius: 0,
        outerRadius: 0,
        startAngle: 0,
        endAngle: 0,
        cornerRadius: 0,
        forceCornerRadius: !1,
        cornerIsExternal: !1,
    },
    cf = (e) => {
        var t = Xn(e, sf),
            {
                cx: n,
                cy: r,
                innerRadius: i,
                outerRadius: a,
                cornerRadius: o,
                forceCornerRadius: s,
                cornerIsExternal: c,
                startAngle: l,
                endAngle: u,
                className: d,
            } = t;
        if (a < i || l === u) return null;
        var f = S(`recharts-sector`, d),
            p = a - i,
            m = Pn(o, p, 0, !0),
            h =
                m > 0 && Math.abs(l - u) < 360
                    ? of({
                          cx: n,
                          cy: r,
                          innerRadius: i,
                          outerRadius: a,
                          cornerRadius: Math.min(m, p / 2),
                          forceCornerRadius: s,
                          cornerIsExternal: c,
                          startAngle: l,
                          endAngle: u,
                      })
                    : af({
                          cx: n,
                          cy: r,
                          innerRadius: i,
                          outerRadius: a,
                          startAngle: l,
                          endAngle: u,
                      });
        return j.createElement(`path`, ef({}, Ae(t), { className: f, d: h }));
    };
function lf(e, t, n) {
    if (e === `horizontal`)
        return [
            { x: t.x, y: n.top },
            { x: t.x, y: n.top + n.height },
        ];
    if (e === `vertical`)
        return [
            { x: n.left, y: t.y },
            { x: n.left + n.width, y: t.y },
        ];
    if (Vn(t)) {
        if (e === `centric`) {
            var { cx: r, cy: i, innerRadius: a, outerRadius: o, angle: s } = t,
                c = zd(r, i, a, s),
                l = zd(r, i, o, s);
            return [
                { x: c.x, y: c.y },
                { x: l.x, y: l.y },
            ];
        }
        return Kd(t);
    }
}
var uf = (e) => e.chartData,
    df = R([uf], (e) => {
        var t = e.chartData == null ? 0 : e.chartData.length - 1;
        return {
            chartData: e.chartData,
            computedData: e.computedData,
            dataEndIndex: t,
            dataStartIndex: 0,
        };
    }),
    ff = (e, t, n, r) => (r ? df(e) : uf(e)),
    pf = (e, t, n) => (n ? df(e) : uf(e));
function mf(e) {
    if (Array.isArray(e) && e.length === 2) {
        var [t, n] = e;
        if (B(t) && B(n)) return !0;
    }
    return !1;
}
function hf(e, t, n) {
    return n ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function gf(e, t) {
    if (t && typeof e != `function` && Array.isArray(e) && e.length === 2) {
        var [n, r] = e,
            i,
            a;
        if (B(n)) i = n;
        else if (typeof n == `function`) return;
        if (B(r)) a = r;
        else if (typeof r == `function`) return;
        var o = [i, a];
        if (mf(o)) return o;
    }
}
function _f(e, t, n) {
    if (n || t != null) {
        if (typeof e == `function` && t != null)
            try {
                var r = e(t, n);
                if (mf(r)) return hf(r, t, n);
            } catch {}
        if (Array.isArray(e) && e.length === 2) {
            var [i, a] = e,
                o,
                s;
            if (i === `auto`) t != null && (o = Math.min(...t));
            else if (P(i)) o = i;
            else if (typeof i == `function`)
                try {
                    t != null && (o = i(t?.[0]));
                } catch {}
            else if (typeof i == `string` && Yo.test(i)) {
                var c = Yo.exec(i);
                if (c == null || c[1] == null || t == null) o = void 0;
                else {
                    var l = +c[1];
                    o = t[0] - l;
                }
            } else o = t?.[0];
            if (a === `auto`) t != null && (s = Math.max(...t));
            else if (P(a)) s = a;
            else if (typeof a == `function`)
                try {
                    t != null && (s = a(t?.[1]));
                } catch {}
            else if (typeof a == `string` && Xo.test(a)) {
                var u = Xo.exec(a);
                if (u == null || u[1] == null || t == null) s = void 0;
                else {
                    var d = +u[1];
                    s = t[1] + d;
                }
            } else s = t?.[1];
            var f = [o, s];
            if (mf(f)) return t == null ? f : hf(f, t, n);
        }
    }
}
var G = t(
    n((e, t, n) => {
        (function (e) {
            var n = 1e9,
                r = {
                    precision: 20,
                    rounding: 4,
                    toExpNeg: -7,
                    toExpPos: 21,
                    LN10: `2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286`,
                },
                i = !0,
                a = `[DecimalError] `,
                o = a + `Invalid argument: `,
                s = a + `Exponent out of range: `,
                c = Math.floor,
                l = Math.pow,
                u = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
                d,
                f = 1e7,
                p = 7,
                m = 9007199254740991,
                h = c(m / p),
                g = {};
            ((g.absoluteValue = g.abs =
                function () {
                    var e = new this.constructor(this);
                    return ((e.s &&= 1), e);
                }),
                (g.comparedTo = g.cmp =
                    function (e) {
                        var t,
                            n,
                            r,
                            i,
                            a = this;
                        if (((e = new a.constructor(e)), a.s !== e.s))
                            return a.s || -e.s;
                        if (a.e !== e.e)
                            return (a.e > e.e) ^ (a.s < 0) ? 1 : -1;
                        for (
                            r = a.d.length,
                                i = e.d.length,
                                t = 0,
                                n = r < i ? r : i;
                            t < n;
                            ++t
                        )
                            if (a.d[t] !== e.d[t])
                                return (a.d[t] > e.d[t]) ^ (a.s < 0) ? 1 : -1;
                        return r === i ? 0 : (r > i) ^ (a.s < 0) ? 1 : -1;
                    }),
                (g.decimalPlaces = g.dp =
                    function () {
                        var e = this,
                            t = e.d.length - 1,
                            n = (t - e.e) * p;
                        if (((t = e.d[t]), t)) for (; t % 10 == 0; t /= 10) n--;
                        return n < 0 ? 0 : n;
                    }),
                (g.dividedBy = g.div =
                    function (e) {
                        return b(this, new this.constructor(e));
                    }),
                (g.dividedToIntegerBy = g.idiv =
                    function (e) {
                        var t = this,
                            n = t.constructor;
                        return D(b(t, new n(e), 0, 1), n.precision);
                    }),
                (g.equals = g.eq =
                    function (e) {
                        return !this.cmp(e);
                    }),
                (g.exponent = function () {
                    return S(this);
                }),
                (g.greaterThan = g.gt =
                    function (e) {
                        return this.cmp(e) > 0;
                    }),
                (g.greaterThanOrEqualTo = g.gte =
                    function (e) {
                        return this.cmp(e) >= 0;
                    }),
                (g.isInteger = g.isint =
                    function () {
                        return this.e > this.d.length - 2;
                    }),
                (g.isNegative = g.isneg =
                    function () {
                        return this.s < 0;
                    }),
                (g.isPositive = g.ispos =
                    function () {
                        return this.s > 0;
                    }),
                (g.isZero = function () {
                    return this.s === 0;
                }),
                (g.lessThan = g.lt =
                    function (e) {
                        return this.cmp(e) < 0;
                    }),
                (g.lessThanOrEqualTo = g.lte =
                    function (e) {
                        return this.cmp(e) < 1;
                    }),
                (g.logarithm = g.log =
                    function (e) {
                        var t,
                            n = this,
                            r = n.constructor,
                            o = r.precision,
                            s = o + 5;
                        if (e === void 0) e = new r(10);
                        else if (((e = new r(e)), e.s < 1 || e.eq(d)))
                            throw Error(a + `NaN`);
                        if (n.s < 1)
                            throw Error(a + (n.s ? `NaN` : `-Infinity`));
                        return n.eq(d)
                            ? new r(0)
                            : ((i = !1),
                              (t = b(T(n, s), T(e, s), s)),
                              (i = !0),
                              D(t, o));
                    }),
                (g.minus = g.sub =
                    function (e) {
                        var t = this;
                        return (
                            (e = new t.constructor(e)),
                            t.s == e.s ? O(t, e) : _(t, ((e.s = -e.s), e))
                        );
                    }),
                (g.modulo = g.mod =
                    function (e) {
                        var t,
                            n = this,
                            r = n.constructor,
                            o = r.precision;
                        if (((e = new r(e)), !e.s)) throw Error(a + `NaN`);
                        return n.s
                            ? ((i = !1),
                              (t = b(n, e, 0, 1).times(e)),
                              (i = !0),
                              n.minus(t))
                            : D(new r(n), o);
                    }),
                (g.naturalExponential = g.exp =
                    function () {
                        return x(this);
                    }),
                (g.naturalLogarithm = g.ln =
                    function () {
                        return T(this);
                    }),
                (g.negated = g.neg =
                    function () {
                        var e = new this.constructor(this);
                        return ((e.s = -e.s || 0), e);
                    }),
                (g.plus = g.add =
                    function (e) {
                        var t = this;
                        return (
                            (e = new t.constructor(e)),
                            t.s == e.s ? _(t, e) : O(t, ((e.s = -e.s), e))
                        );
                    }),
                (g.precision = g.sd =
                    function (e) {
                        var t,
                            n,
                            r,
                            i = this;
                        if (e !== void 0 && e !== !!e && e !== 1 && e !== 0)
                            throw Error(o + e);
                        if (
                            ((t = S(i) + 1),
                            (r = i.d.length - 1),
                            (n = r * p + 1),
                            (r = i.d[r]),
                            r)
                        ) {
                            for (; r % 10 == 0; r /= 10) n--;
                            for (r = i.d[0]; r >= 10; r /= 10) n++;
                        }
                        return e && t > n ? t : n;
                    }),
                (g.squareRoot = g.sqrt =
                    function () {
                        var e,
                            t,
                            n,
                            r,
                            o,
                            s,
                            l,
                            u = this,
                            d = u.constructor;
                        if (u.s < 1) {
                            if (!u.s) return new d(0);
                            throw Error(a + `NaN`);
                        }
                        for (
                            e = S(u),
                                i = !1,
                                o = Math.sqrt(+u),
                                o == 0 || o == 1 / 0
                                    ? ((t = y(u.d)),
                                      (t.length + e) % 2 == 0 && (t += `0`),
                                      (o = Math.sqrt(t)),
                                      (e = c((e + 1) / 2) - (e < 0 || e % 2)),
                                      o == 1 / 0
                                          ? (t = `5e` + e)
                                          : ((t = o.toExponential()),
                                            (t =
                                                t.slice(0, t.indexOf(`e`) + 1) +
                                                e)),
                                      (r = new d(t)))
                                    : (r = new d(o.toString())),
                                n = d.precision,
                                o = l = n + 3;
                            ;
                        )
                            if (
                                ((s = r),
                                (r = s.plus(b(u, s, l + 2)).times(0.5)),
                                y(s.d).slice(0, l) === (t = y(r.d)).slice(0, l))
                            ) {
                                if (
                                    ((t = t.slice(l - 3, l + 1)),
                                    o == l && t == `4999`)
                                ) {
                                    if ((D(s, n + 1, 0), s.times(s).eq(u))) {
                                        r = s;
                                        break;
                                    }
                                } else if (t != `9999`) break;
                                l += 4;
                            }
                        return ((i = !0), D(r, n));
                    }),
                (g.times = g.mul =
                    function (e) {
                        var t,
                            n,
                            r,
                            a,
                            o,
                            s,
                            c,
                            l,
                            u,
                            d = this,
                            p = d.constructor,
                            m = d.d,
                            h = (e = new p(e)).d;
                        if (!d.s || !e.s) return new p(0);
                        for (
                            e.s *= d.s,
                                n = d.e + e.e,
                                l = m.length,
                                u = h.length,
                                l < u &&
                                    ((o = m),
                                    (m = h),
                                    (h = o),
                                    (s = l),
                                    (l = u),
                                    (u = s)),
                                o = [],
                                s = l + u,
                                r = s;
                            r--;
                        )
                            o.push(0);
                        for (r = u; --r >= 0;) {
                            for (t = 0, a = l + r; a > r;)
                                ((c = o[a] + h[r] * m[a - r - 1] + t),
                                    (o[a--] = (c % f) | 0),
                                    (t = (c / f) | 0));
                            o[a] = ((o[a] + t) % f) | 0;
                        }
                        for (; !o[--s];) o.pop();
                        return (
                            t ? ++n : o.shift(),
                            (e.d = o),
                            (e.e = n),
                            i ? D(e, p.precision) : e
                        );
                    }),
                (g.toDecimalPlaces = g.todp =
                    function (e, t) {
                        var r = this,
                            i = r.constructor;
                        return (
                            (r = new i(r)),
                            e === void 0
                                ? r
                                : (v(e, 0, n),
                                  t === void 0 ? (t = i.rounding) : v(t, 0, 8),
                                  D(r, e + S(r) + 1, t))
                        );
                    }),
                (g.toExponential = function (e, t) {
                    var r,
                        i = this,
                        a = i.constructor;
                    return (
                        e === void 0
                            ? (r = k(i, !0))
                            : (v(e, 0, n),
                              t === void 0 ? (t = a.rounding) : v(t, 0, 8),
                              (i = D(new a(i), e + 1, t)),
                              (r = k(i, !0, e + 1))),
                        r
                    );
                }),
                (g.toFixed = function (e, t) {
                    var r,
                        i,
                        a = this,
                        o = a.constructor;
                    return e === void 0
                        ? k(a)
                        : (v(e, 0, n),
                          t === void 0 ? (t = o.rounding) : v(t, 0, 8),
                          (i = D(new o(a), e + S(a) + 1, t)),
                          (r = k(i.abs(), !1, e + S(i) + 1)),
                          a.isneg() && !a.isZero() ? `-` + r : r);
                }),
                (g.toInteger = g.toint =
                    function () {
                        var e = this,
                            t = e.constructor;
                        return D(new t(e), S(e) + 1, t.rounding);
                    }),
                (g.toNumber = function () {
                    return +this;
                }),
                (g.toPower = g.pow =
                    function (e) {
                        var t,
                            n,
                            r,
                            o,
                            s,
                            l,
                            u = this,
                            f = u.constructor,
                            h = 12,
                            g = +(e = new f(e));
                        if (!e.s) return new f(d);
                        if (((u = new f(u)), !u.s)) {
                            if (e.s < 1) throw Error(a + `Infinity`);
                            return u;
                        }
                        if (u.eq(d)) return u;
                        if (((r = f.precision), e.eq(d))) return D(u, r);
                        if (
                            ((t = e.e),
                            (n = e.d.length - 1),
                            (l = t >= n),
                            (s = u.s),
                            !l)
                        ) {
                            if (s < 0) throw Error(a + `NaN`);
                        } else if ((n = g < 0 ? -g : g) <= m) {
                            for (
                                o = new f(d), t = Math.ceil(r / p + 4), i = !1;
                                n % 2 && ((o = o.times(u)), ee(o.d, t)),
                                    (n = c(n / 2)),
                                    n !== 0;
                            )
                                ((u = u.times(u)), ee(u.d, t));
                            return (
                                (i = !0), e.s < 0 ? new f(d).div(o) : D(o, r)
                            );
                        }
                        return (
                            (s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1),
                            (u.s = 1),
                            (i = !1),
                            (o = e.times(T(u, r + h))),
                            (i = !0),
                            (o = x(o)),
                            (o.s = s),
                            o
                        );
                    }),
                (g.toPrecision = function (e, t) {
                    var r,
                        i,
                        a = this,
                        o = a.constructor;
                    return (
                        e === void 0
                            ? ((r = S(a)),
                              (i = k(a, r <= o.toExpNeg || r >= o.toExpPos)))
                            : (v(e, 1, n),
                              t === void 0 ? (t = o.rounding) : v(t, 0, 8),
                              (a = D(new o(a), e, t)),
                              (r = S(a)),
                              (i = k(a, e <= r || r <= o.toExpNeg, e))),
                        i
                    );
                }),
                (g.toSignificantDigits = g.tosd =
                    function (e, t) {
                        var r = this,
                            i = r.constructor;
                        return (
                            e === void 0
                                ? ((e = i.precision), (t = i.rounding))
                                : (v(e, 1, n),
                                  t === void 0 ? (t = i.rounding) : v(t, 0, 8)),
                            D(new i(r), e, t)
                        );
                    }),
                (g.toString =
                    g.valueOf =
                    g.val =
                    g.toJSON =
                        function () {
                            var e = this,
                                t = S(e),
                                n = e.constructor;
                            return k(e, t <= n.toExpNeg || t >= n.toExpPos);
                        }));
            function _(e, t) {
                var n,
                    r,
                    a,
                    o,
                    s,
                    c,
                    l,
                    u,
                    d = e.constructor,
                    m = d.precision;
                if (!e.s || !t.s)
                    return (t.s || (t = new d(e)), i ? D(t, m) : t);
                if (
                    ((l = e.d),
                    (u = t.d),
                    (s = e.e),
                    (a = t.e),
                    (l = l.slice()),
                    (o = s - a),
                    o)
                ) {
                    for (
                        o < 0
                            ? ((r = l), (o = -o), (c = u.length))
                            : ((r = u), (a = s), (c = l.length)),
                            s = Math.ceil(m / p),
                            c = s > c ? s + 1 : c + 1,
                            o > c && ((o = c), (r.length = 1)),
                            r.reverse();
                        o--;
                    )
                        r.push(0);
                    r.reverse();
                }
                for (
                    c = l.length,
                        o = u.length,
                        c - o < 0 && ((o = c), (r = u), (u = l), (l = r)),
                        n = 0;
                    o;
                )
                    ((n = ((l[--o] = l[o] + u[o] + n) / f) | 0), (l[o] %= f));
                for (n && (l.unshift(n), ++a), c = l.length; l[--c] == 0;)
                    l.pop();
                return ((t.d = l), (t.e = a), i ? D(t, m) : t);
            }
            function v(e, t, n) {
                if (e !== ~~e || e < t || e > n) throw Error(o + e);
            }
            function y(e) {
                var t,
                    n,
                    r,
                    i = e.length - 1,
                    a = ``,
                    o = e[0];
                if (i > 0) {
                    for (a += o, t = 1; t < i; t++)
                        ((r = e[t] + ``),
                            (n = p - r.length),
                            n && (a += w(n)),
                            (a += r));
                    ((o = e[t]),
                        (r = o + ``),
                        (n = p - r.length),
                        n && (a += w(n)));
                } else if (o === 0) return `0`;
                for (; o % 10 == 0;) o /= 10;
                return a + o;
            }
            var b = (function () {
                function e(e, t) {
                    var n,
                        r = 0,
                        i = e.length;
                    for (e = e.slice(); i--;)
                        ((n = e[i] * t + r),
                            (e[i] = (n % f) | 0),
                            (r = (n / f) | 0));
                    return (r && e.unshift(r), e);
                }
                function t(e, t, n, r) {
                    var i, a;
                    if (n != r) a = n > r ? 1 : -1;
                    else
                        for (i = a = 0; i < n; i++)
                            if (e[i] != t[i]) {
                                a = e[i] > t[i] ? 1 : -1;
                                break;
                            }
                    return a;
                }
                function n(e, t, n) {
                    for (var r = 0; n--;)
                        ((e[n] -= r),
                            (r = +(e[n] < t[n])),
                            (e[n] = r * f + e[n] - t[n]));
                    for (; !e[0] && e.length > 1;) e.shift();
                }
                return function (r, i, o, s) {
                    var c,
                        l,
                        u,
                        d,
                        m,
                        h,
                        g,
                        _,
                        v,
                        y,
                        b,
                        x,
                        C,
                        w,
                        T,
                        E,
                        O,
                        k,
                        ee = r.constructor,
                        te = r.s == i.s ? 1 : -1,
                        ne = r.d,
                        A = i.d;
                    if (!r.s) return new ee(r);
                    if (!i.s) throw Error(a + `Division by zero`);
                    for (
                        l = r.e - i.e,
                            O = A.length,
                            T = ne.length,
                            g = new ee(te),
                            _ = g.d = [],
                            u = 0;
                        A[u] == (ne[u] || 0);
                    )
                        ++u;
                    if (
                        (A[u] > (ne[u] || 0) && --l,
                        (x =
                            o == null
                                ? (o = ee.precision)
                                : s
                                  ? o + (S(r) - S(i)) + 1
                                  : o),
                        x < 0)
                    )
                        return new ee(0);
                    if (((x = (x / p + 2) | 0), (u = 0), O == 1))
                        for (d = 0, A = A[0], x++; (u < T || d) && x--; u++)
                            ((C = d * f + (ne[u] || 0)),
                                (_[u] = (C / A) | 0),
                                (d = (C % A) | 0));
                    else {
                        for (
                            d = (f / (A[0] + 1)) | 0,
                                d > 1 &&
                                    ((A = e(A, d)),
                                    (ne = e(ne, d)),
                                    (O = A.length),
                                    (T = ne.length)),
                                w = O,
                                v = ne.slice(0, O),
                                y = v.length;
                            y < O;
                        )
                            v[y++] = 0;
                        ((k = A.slice()),
                            k.unshift(0),
                            (E = A[0]),
                            A[1] >= f / 2 && ++E);
                        do
                            ((d = 0),
                                (c = t(A, v, O, y)),
                                c < 0
                                    ? ((b = v[0]),
                                      O != y && (b = b * f + (v[1] || 0)),
                                      (d = (b / E) | 0),
                                      d > 1
                                          ? (d >= f && (d = f - 1),
                                            (m = e(A, d)),
                                            (h = m.length),
                                            (y = v.length),
                                            (c = t(m, v, h, y)),
                                            c == 1 &&
                                                (d--, n(m, O < h ? k : A, h)))
                                          : (d == 0 && (c = d = 1),
                                            (m = A.slice())),
                                      (h = m.length),
                                      h < y && m.unshift(0),
                                      n(v, m, y),
                                      c == -1 &&
                                          ((y = v.length),
                                          (c = t(A, v, O, y)),
                                          c < 1 &&
                                              (d++, n(v, O < y ? k : A, y))),
                                      (y = v.length))
                                    : c === 0 && (d++, (v = [0])),
                                (_[u++] = d),
                                c && v[0]
                                    ? (v[y++] = ne[w] || 0)
                                    : ((v = [ne[w]]), (y = 1)));
                        while ((w++ < T || v[0] !== void 0) && x--);
                    }
                    return (
                        _[0] || _.shift(), (g.e = l), D(g, s ? o + S(g) + 1 : o)
                    );
                };
            })();
            function x(e, t) {
                var n,
                    r,
                    a,
                    o,
                    c,
                    u,
                    f = 0,
                    p = 0,
                    m = e.constructor,
                    h = m.precision;
                if (S(e) > 16) throw Error(s + S(e));
                if (!e.s) return new m(d);
                for (
                    t == null ? ((i = !1), (u = h)) : (u = t),
                        c = new m(0.03125);
                    e.abs().gte(0.1);
                )
                    ((e = e.times(c)), (p += 5));
                for (
                    r = ((Math.log(l(2, p)) / Math.LN10) * 2 + 5) | 0,
                        u += r,
                        n = a = o = new m(d),
                        m.precision = u;
                    ;
                ) {
                    if (
                        ((a = D(a.times(e), u)),
                        (n = n.times(++f)),
                        (c = o.plus(b(a, n, u))),
                        y(c.d).slice(0, u) === y(o.d).slice(0, u))
                    ) {
                        for (; p--;) o = D(o.times(o), u);
                        return (
                            (m.precision = h),
                            t == null ? ((i = !0), D(o, h)) : o
                        );
                    }
                    o = c;
                }
            }
            function S(e) {
                for (var t = e.e * p, n = e.d[0]; n >= 10; n /= 10) t++;
                return t;
            }
            function C(e, t, n) {
                if (t > e.LN10.sd())
                    throw (
                        (i = !0),
                        n && (e.precision = n),
                        Error(a + `LN10 precision limit exceeded`)
                    );
                return D(new e(e.LN10), t);
            }
            function w(e) {
                for (var t = ``; e--;) t += `0`;
                return t;
            }
            function T(e, t) {
                var n,
                    r,
                    o,
                    s,
                    c,
                    l,
                    u,
                    f,
                    p,
                    m = 1,
                    h = 10,
                    g = e,
                    _ = g.d,
                    v = g.constructor,
                    x = v.precision;
                if (g.s < 1) throw Error(a + (g.s ? `NaN` : `-Infinity`));
                if (g.eq(d)) return new v(0);
                if ((t == null ? ((i = !1), (f = x)) : (f = t), g.eq(10)))
                    return (t ?? (i = !0), C(v, f));
                if (
                    ((f += h),
                    (v.precision = f),
                    (n = y(_)),
                    (r = n.charAt(0)),
                    (s = S(g)),
                    Math.abs(s) < 0x5543df729c000)
                ) {
                    for (; (r < 7 && r != 1) || (r == 1 && n.charAt(1) > 3);)
                        ((g = g.times(e)),
                            (n = y(g.d)),
                            (r = n.charAt(0)),
                            m++);
                    ((s = S(g)),
                        r > 1
                            ? ((g = new v(`0.` + n)), s++)
                            : (g = new v(r + `.` + n.slice(1))));
                } else
                    return (
                        (u = C(v, f + 2, x).times(s + ``)),
                        (g = T(new v(r + `.` + n.slice(1)), f - h).plus(u)),
                        (v.precision = x),
                        t == null ? ((i = !0), D(g, x)) : g
                    );
                for (
                    l = c = g = b(g.minus(d), g.plus(d), f),
                        p = D(g.times(g), f),
                        o = 3;
                    ;
                ) {
                    if (
                        ((c = D(c.times(p), f)),
                        (u = l.plus(b(c, new v(o), f))),
                        y(u.d).slice(0, f) === y(l.d).slice(0, f))
                    )
                        return (
                            (l = l.times(2)),
                            s !== 0 &&
                                (l = l.plus(C(v, f + 2, x).times(s + ``))),
                            (l = b(l, new v(m), f)),
                            (v.precision = x),
                            t == null ? ((i = !0), D(l, x)) : l
                        );
                    ((l = u), (o += 2));
                }
            }
            function E(e, t) {
                var n, r, a;
                for (
                    (n = t.indexOf(`.`)) > -1 && (t = t.replace(`.`, ``)),
                        (r = t.search(/e/i)) > 0
                            ? (n < 0 && (n = r),
                              (n += +t.slice(r + 1)),
                              (t = t.substring(0, r)))
                            : n < 0 && (n = t.length),
                        r = 0;
                    t.charCodeAt(r) === 48;
                )
                    ++r;
                for (a = t.length; t.charCodeAt(a - 1) === 48;) --a;
                if (((t = t.slice(r, a)), t)) {
                    if (
                        ((a -= r),
                        (n = n - r - 1),
                        (e.e = c(n / p)),
                        (e.d = []),
                        (r = (n + 1) % p),
                        n < 0 && (r += p),
                        r < a)
                    ) {
                        for (r && e.d.push(+t.slice(0, r)), a -= p; r < a;)
                            e.d.push(+t.slice(r, (r += p)));
                        ((t = t.slice(r)), (r = p - t.length));
                    } else r -= a;
                    for (; r--;) t += `0`;
                    if ((e.d.push(+t), i && (e.e > h || e.e < -h)))
                        throw Error(s + n);
                } else ((e.s = 0), (e.e = 0), (e.d = [0]));
                return e;
            }
            function D(e, t, n) {
                var r,
                    a,
                    o,
                    u,
                    d,
                    m,
                    g,
                    _,
                    v = e.d;
                for (u = 1, o = v[0]; o >= 10; o /= 10) u++;
                if (((r = t - u), r < 0)) ((r += p), (a = t), (g = v[(_ = 0)]));
                else {
                    if (((_ = Math.ceil((r + 1) / p)), (o = v.length), _ >= o))
                        return e;
                    for (g = o = v[_], u = 1; o >= 10; o /= 10) u++;
                    ((r %= p), (a = r - p + u));
                }
                if (
                    (n !== void 0 &&
                        ((o = l(10, u - a - 1)),
                        (d = ((g / o) % 10) | 0),
                        (m = t < 0 || v[_ + 1] !== void 0 || g % o),
                        (m =
                            n < 4
                                ? (d || m) && (n == 0 || n == (e.s < 0 ? 3 : 2))
                                : d > 5 ||
                                  (d == 5 &&
                                      (n == 4 ||
                                          m ||
                                          (n == 6 &&
                                              ((r > 0
                                                  ? a > 0
                                                      ? g / l(10, u - a)
                                                      : 0
                                                  : v[_ - 1]) %
                                                  10) &
                                                  1) ||
                                          n == (e.s < 0 ? 8 : 7))))),
                    t < 1 || !v[0])
                )
                    return (
                        m
                            ? ((o = S(e)),
                              (v.length = 1),
                              (t = t - o - 1),
                              (v[0] = l(10, (p - (t % p)) % p)),
                              (e.e = c(-t / p) || 0))
                            : ((v.length = 1), (v[0] = e.e = e.s = 0)),
                        e
                    );
                if (
                    (r == 0
                        ? ((v.length = _), (o = 1), _--)
                        : ((v.length = _ + 1),
                          (o = l(10, p - r)),
                          (v[_] =
                              a > 0
                                  ? (((g / l(10, u - a)) % l(10, a)) | 0) * o
                                  : 0)),
                    m)
                )
                    for (;;)
                        if (_ == 0) {
                            (v[0] += o) == f && ((v[0] = 1), ++e.e);
                            break;
                        } else {
                            if (((v[_] += o), v[_] != f)) break;
                            ((v[_--] = 0), (o = 1));
                        }
                for (r = v.length; v[--r] === 0;) v.pop();
                if (i && (e.e > h || e.e < -h)) throw Error(s + S(e));
                return e;
            }
            function O(e, t) {
                var n,
                    r,
                    a,
                    o,
                    s,
                    c,
                    l,
                    u,
                    d,
                    m,
                    h = e.constructor,
                    g = h.precision;
                if (!e.s || !t.s)
                    return (
                        t.s ? (t.s = -t.s) : (t = new h(e)), i ? D(t, g) : t
                    );
                if (
                    ((l = e.d),
                    (m = t.d),
                    (r = t.e),
                    (u = e.e),
                    (l = l.slice()),
                    (s = u - r),
                    s)
                ) {
                    for (
                        d = s < 0,
                            d
                                ? ((n = l), (s = -s), (c = m.length))
                                : ((n = m), (r = u), (c = l.length)),
                            a = Math.max(Math.ceil(g / p), c) + 2,
                            s > a && ((s = a), (n.length = 1)),
                            n.reverse(),
                            a = s;
                        a--;
                    )
                        n.push(0);
                    n.reverse();
                } else {
                    for (
                        a = l.length,
                            c = m.length,
                            d = a < c,
                            d && (c = a),
                            a = 0;
                        a < c;
                        a++
                    )
                        if (l[a] != m[a]) {
                            d = l[a] < m[a];
                            break;
                        }
                    s = 0;
                }
                for (
                    d && ((n = l), (l = m), (m = n), (t.s = -t.s)),
                        c = l.length,
                        a = m.length - c;
                    a > 0;
                    --a
                )
                    l[c++] = 0;
                for (a = m.length; a > s;) {
                    if (l[--a] < m[a]) {
                        for (o = a; o && l[--o] === 0;) l[o] = f - 1;
                        (--l[o], (l[a] += f));
                    }
                    l[a] -= m[a];
                }
                for (; l[--c] === 0;) l.pop();
                for (; l[0] === 0; l.shift()) --r;
                return l[0]
                    ? ((t.d = l), (t.e = r), i ? D(t, g) : t)
                    : new h(0);
            }
            function k(e, t, n) {
                var r,
                    i = S(e),
                    a = y(e.d),
                    o = a.length;
                return (
                    t
                        ? (n && (r = n - o) > 0
                              ? (a = a.charAt(0) + `.` + a.slice(1) + w(r))
                              : o > 1 && (a = a.charAt(0) + `.` + a.slice(1)),
                          (a = a + (i < 0 ? `e` : `e+`) + i))
                        : i < 0
                          ? ((a = `0.` + w(-i - 1) + a),
                            n && (r = n - o) > 0 && (a += w(r)))
                          : i >= o
                            ? ((a += w(i + 1 - o)),
                              n && (r = n - i - 1) > 0 && (a = a + `.` + w(r)))
                            : ((r = i + 1) < o &&
                                  (a = a.slice(0, r) + `.` + a.slice(r)),
                              n &&
                                  (r = n - o) > 0 &&
                                  (i + 1 === o && (a += `.`), (a += w(r)))),
                    e.s < 0 ? `-` + a : a
                );
            }
            function ee(e, t) {
                if (e.length > t) return ((e.length = t), !0);
            }
            function te(e) {
                var t, n, r;
                function i(e) {
                    var t = this;
                    if (!(t instanceof i)) return new i(e);
                    if (((t.constructor = i), e instanceof i))
                        ((t.s = e.s),
                            (t.e = e.e),
                            (t.d = (e = e.d) ? e.slice() : e));
                    else {
                        if (typeof e == `number`) {
                            if (e * 0 != 0) throw Error(o + e);
                            if (e > 0) t.s = 1;
                            else if (e < 0) ((e = -e), (t.s = -1));
                            else {
                                ((t.s = 0), (t.e = 0), (t.d = [0]));
                                return;
                            }
                            if (e === ~~e && e < 1e7) {
                                ((t.e = 0), (t.d = [e]));
                                return;
                            }
                            return E(t, e.toString());
                        }
                        if (typeof e != `string`) throw Error(o + e);
                        if (
                            (e.charCodeAt(0) === 45
                                ? ((e = e.slice(1)), (t.s = -1))
                                : (t.s = 1),
                            u.test(e))
                        )
                            E(t, e);
                        else throw Error(o + e);
                    }
                }
                if (
                    ((i.prototype = g),
                    (i.ROUND_UP = 0),
                    (i.ROUND_DOWN = 1),
                    (i.ROUND_CEIL = 2),
                    (i.ROUND_FLOOR = 3),
                    (i.ROUND_HALF_UP = 4),
                    (i.ROUND_HALF_DOWN = 5),
                    (i.ROUND_HALF_EVEN = 6),
                    (i.ROUND_HALF_CEIL = 7),
                    (i.ROUND_HALF_FLOOR = 8),
                    (i.clone = te),
                    (i.config = i.set = ne),
                    e === void 0 && (e = {}),
                    e)
                )
                    for (
                        r = [
                            `precision`,
                            `rounding`,
                            `toExpNeg`,
                            `toExpPos`,
                            `LN10`,
                        ],
                            t = 0;
                        t < r.length;
                    )
                        e.hasOwnProperty((n = r[t++])) || (e[n] = this[n]);
                return (i.config(e), i);
            }
            function ne(e) {
                if (!e || typeof e != `object`)
                    throw Error(a + `Object expected`);
                var t,
                    r,
                    i,
                    s = [
                        `precision`,
                        1,
                        n,
                        `rounding`,
                        0,
                        8,
                        `toExpNeg`,
                        -1 / 0,
                        0,
                        `toExpPos`,
                        0,
                        1 / 0,
                    ];
                for (t = 0; t < s.length; t += 3)
                    if ((i = e[(r = s[t])]) !== void 0) {
                        if (c(i) === i && i >= s[t + 1] && i <= s[t + 2])
                            this[r] = i;
                        else throw Error(o + r + `: ` + i);
                    }
                if ((i = e[(r = `LN10`)]) !== void 0) {
                    if (i == Math.LN10) this[r] = new this(i);
                    else throw Error(o + r + `: ` + i);
                }
                return this;
            }
            ((r = te(r)),
                (r.default = r.Decimal = r),
                (d = new r(1)),
                typeof define == `function` && define.amd
                    ? define(function () {
                          return r;
                      })
                    : t !== void 0 && t.exports
                      ? (t.exports = r)
                      : ((e ||=
                            typeof self < `u` && self && self.self == self
                                ? self
                                : Function(`return this`)()),
                        (e.Decimal = r)));
        })(n);
    })(),
);
function vf(e) {
    return e === 0
        ? 1
        : Math.floor(new G.default(e).abs().log(10).toNumber()) + 1;
}
function yf(e, t, n) {
    for (var r = new G.default(e), i = 0, a = []; r.lt(t) && i < 1e5;)
        (a.push(r.toNumber()), (r = r.add(n)), i++);
    return a;
}
var bf = (e) => {
        var [t, n] = e,
            [r, i] = [t, n];
        return (t > n && ([r, i] = [n, t]), [r, i]);
    },
    xf = (e, t, n) => {
        if (e.lte(0)) return new G.default(0);
        var r = vf(e.toNumber()),
            i = new G.default(10).pow(r),
            a = e.div(i),
            o = r === 1 ? 0.1 : 0.05,
            s = new G.default(Math.ceil(a.div(o).toNumber()))
                .add(n)
                .mul(o)
                .mul(i);
        return t
            ? new G.default(s.toNumber())
            : new G.default(Math.ceil(s.toNumber()));
    },
    Sf = (e, t, n) => {
        if (e.lte(0)) return new G.default(0);
        var r = [1, 2, 2.5, 5],
            i = e.toNumber(),
            a = Math.floor(new G.default(i).abs().log(10).toNumber()),
            o = new G.default(10).pow(a),
            s = e.div(o).toNumber(),
            c = r.findIndex((e) => e >= s - 1e-10);
        if ((c === -1 && ((o = o.mul(10)), (c = 0)), (c += n), c >= r.length)) {
            var l = Math.floor(c / r.length);
            ((c %= r.length), (o = o.mul(new G.default(10).pow(l))));
        }
        var u = r[c] ?? 1,
            d = new G.default(u).mul(o);
        return t ? d : new G.default(Math.ceil(d.toNumber()));
    },
    Cf = (e, t, n) => {
        var r = new G.default(1),
            i = new G.default(e);
        if (!i.isint() && n) {
            var a = Math.abs(e);
            a < 1
                ? ((r = new G.default(10).pow(vf(e) - 1)),
                  (i = new G.default(Math.floor(i.div(r).toNumber())).mul(r)))
                : a > 1 && (i = new G.default(Math.floor(e)));
        } else
            e === 0
                ? (i = new G.default(Math.floor((t - 1) / 2)))
                : n || (i = new G.default(Math.floor(e)));
        for (var o = Math.floor((t - 1) / 2), s = [], c = 0; c < t; c++)
            s.push(i.add(new G.default(c - o).mul(r)).toNumber());
        return s;
    },
    wf = function (e, t, n, r) {
        var i =
                arguments.length > 4 && arguments[4] !== void 0
                    ? arguments[4]
                    : 0,
            a =
                arguments.length > 5 && arguments[5] !== void 0
                    ? arguments[5]
                    : xf;
        if (!Number.isFinite((t - e) / (n - 1)))
            return {
                step: new G.default(0),
                tickMin: new G.default(0),
                tickMax: new G.default(0),
            };
        var o = a(new G.default(t).sub(e).div(n - 1), r, i),
            s;
        e <= 0 && t >= 0
            ? (s = new G.default(0))
            : ((s = new G.default(e).add(t).div(2)),
              (s = s.sub(new G.default(s).mod(o))));
        var c = Math.ceil(s.sub(e).div(o).toNumber()),
            l = Math.ceil(new G.default(t).sub(s).div(o).toNumber()),
            u = c + l + 1;
        return u > n
            ? wf(e, t, n, r, i + 1, a)
            : (u < n &&
                  ((l = t > 0 ? l + (n - u) : l),
                  (c = t > 0 ? c : c + (n - u))),
              {
                  step: o,
                  tickMin: s.sub(new G.default(c).mul(o)),
                  tickMax: s.add(new G.default(l).mul(o)),
              });
    },
    Tf = function (e) {
        var [t, n] = e,
            r =
                arguments.length > 1 && arguments[1] !== void 0
                    ? arguments[1]
                    : 6,
            i =
                arguments.length > 2 && arguments[2] !== void 0
                    ? arguments[2]
                    : !0,
            a =
                arguments.length > 3 && arguments[3] !== void 0
                    ? arguments[3]
                    : `auto`,
            o = Math.max(r, 2),
            [s, c] = bf([t, n]);
        if (s === -1 / 0 || c === 1 / 0) {
            var l =
                c === 1 / 0
                    ? [s, ...Array(r - 1).fill(1 / 0)]
                    : [...Array(r - 1).fill(-1 / 0), c];
            return t > n ? l.reverse() : l;
        }
        if (s === c) return Cf(s, r, i);
        var {
                step: u,
                tickMin: d,
                tickMax: f,
            } = wf(s, c, o, i, 0, a === `snap125` ? Sf : xf),
            p = yf(d, f.add(new G.default(0.1).mul(u)), u);
        return t > n ? p.reverse() : p;
    },
    Ef = function (e, t) {
        var [n, r] = e,
            i =
                arguments.length > 2 && arguments[2] !== void 0
                    ? arguments[2]
                    : !0,
            a =
                arguments.length > 3 && arguments[3] !== void 0
                    ? arguments[3]
                    : `auto`,
            [o, s] = bf([n, r]);
        if (o === -1 / 0 || s === 1 / 0) return [n, r];
        if (o === s) return [o];
        var c = a === `snap125` ? Sf : xf,
            l = Math.max(t, 2),
            u = c(new G.default(s).sub(o).div(l - 1), i, 0),
            d = [...yf(new G.default(o), new G.default(s), u), s];
        return (
            i === !1 && (d = d.map((e) => Math.round(e))),
            n > r ? d.reverse() : d
        );
    },
    Df = (e) => e.rootProps.maxBarSize,
    Of = (e) => e.rootProps.barGap,
    kf = (e) => e.rootProps.barCategoryGap,
    Af = (e) => e.rootProps.barSize,
    jf = (e) => e.rootProps.stackOffset,
    Mf = (e) => e.rootProps.reverseStackOrder,
    Nf = (e) => e.options.chartName,
    Pf = (e) => e.rootProps.syncId,
    Ff = (e) => e.rootProps.syncMethod,
    If = (e) => e.options.eventEmitter,
    Lf = (e) => e.rootProps.baseValue,
    Rf = {
        grid: -100,
        barBackground: -50,
        area: 100,
        cursorRectangle: 200,
        bar: 300,
        line: 400,
        axis: 500,
        scatter: 600,
        activeBar: 1e3,
        cursorLine: 1100,
        activeDot: 1200,
        label: 2e3,
    },
    zf = {
        allowDecimals: !1,
        allowDuplicatedCategory: !0,
        allowDataOverflow: !1,
        angle: 0,
        angleAxisId: 0,
        axisLine: !0,
        axisLineType: `polygon`,
        cx: 0,
        cy: 0,
        hide: !1,
        includeHidden: !1,
        label: !1,
        niceTicks: `auto`,
        orientation: `outer`,
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickLine: !0,
        tickSize: 8,
        type: `auto`,
        zIndex: Rf.axis,
    },
    Bf = {
        allowDataOverflow: !1,
        allowDecimals: !1,
        allowDuplicatedCategory: !0,
        angle: 0,
        axisLine: !0,
        includeHidden: !1,
        hide: !1,
        niceTicks: `auto`,
        label: !1,
        orientation: `right`,
        radiusAxisId: 0,
        reversed: !1,
        scale: `auto`,
        stroke: `#ccc`,
        tick: !0,
        tickCount: 5,
        tickLine: !0,
        type: `auto`,
        zIndex: Rf.axis,
    },
    Vf = (e, t) => {
        if (e && t) return e != null && e.reversed ? [t[1], t[0]] : t;
    };
function Hf(e, t, n) {
    if (n !== `auto`) return n;
    if (e != null) return Io(e, t) ? `category` : `number`;
}
function Uf(e, t) {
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
function Wf(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Uf(Object(n), !0).forEach(function (t) {
                  Gf(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Uf(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Gf(e, t, n) {
    return (
        (t = Kf(t)) in e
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
function Kf(e) {
    var t = qf(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function qf(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Jf = {
        allowDataOverflow: zf.allowDataOverflow,
        allowDecimals: zf.allowDecimals,
        allowDuplicatedCategory: !1,
        dataKey: void 0,
        domain: void 0,
        id: zf.angleAxisId,
        includeHidden: !1,
        name: void 0,
        reversed: zf.reversed,
        scale: zf.scale,
        tick: zf.tick,
        tickCount: void 0,
        ticks: void 0,
        type: zf.type,
        unit: void 0,
        niceTicks: `auto`,
    },
    Yf = {
        allowDataOverflow: Bf.allowDataOverflow,
        allowDecimals: Bf.allowDecimals,
        allowDuplicatedCategory: Bf.allowDuplicatedCategory,
        dataKey: void 0,
        domain: void 0,
        id: Bf.radiusAxisId,
        includeHidden: Bf.includeHidden,
        name: void 0,
        reversed: Bf.reversed,
        scale: Bf.scale,
        tick: Bf.tick,
        tickCount: Bf.tickCount,
        ticks: void 0,
        type: Bf.type,
        unit: void 0,
        niceTicks: `auto`,
    },
    Xf = R(
        [
            (e, t) => {
                if (t != null) return e.polarAxis.angleAxis[t];
            },
            ec,
        ],
        (e, t) => {
            if (e != null) return e;
            var n = Hf(t, `angleAxis`, Jf.type) ?? `category`;
            return Wf(Wf({}, Jf), {}, { type: n });
        },
    ),
    Zf = R([(e, t) => e.polarAxis.radiusAxis[t], ec], (e, t) => {
        if (e != null) return e;
        var n = Hf(t, `radiusAxis`, Yf.type) ?? `category`;
        return Wf(Wf({}, Yf), {}, { type: n });
    }),
    Qf = (e) => e.polarOptions,
    $f = R([ns, rs, V], Bd),
    ep = R([Qf, $f], (e, t) => {
        if (e != null) return Pn(e.innerRadius, t, 0);
    }),
    tp = R([Qf, $f], (e, t) => {
        if (e != null) return Pn(e.outerRadius, t, t * 0.8);
    }),
    np = R([Qf], (e) => {
        if (e == null) return [0, 0];
        var { startAngle: t, endAngle: n } = e;
        return [t, n];
    });
R([Xf, np], Vf);
var rp = R([$f, ep, tp], (e, t, n) => {
    if (e != null && t != null && n != null) return [t, n];
});
R([Zf, rp], Vf);
var ip = R([H, Qf, ep, tp, ns, rs], (e, t, n, r, i, a) => {
        if (
            !(
                (e !== `centric` && e !== `radial`) ||
                t == null ||
                n == null ||
                r == null
            )
        ) {
            var { cx: o, cy: s, startAngle: c, endAngle: l } = t;
            return {
                cx: Pn(o, i, i / 2),
                cy: Pn(s, a, a / 2),
                innerRadius: n,
                outerRadius: r,
                startAngle: c,
                endAngle: l,
                clockWise: !1,
            };
        }
    }),
    K = (e, t) => t,
    ap = (e, t, n) => n;
function op(e) {
    return e?.id;
}
function sp(e, t, n) {
    var { chartData: r = [] } = t,
        { allowDuplicatedCategory: i, dataKey: a } = n,
        o = new Map();
    return (
        e.forEach((e) => {
            var t = e.data ?? r;
            if (t != null && t.length !== 0) {
                var n = op(e);
                t.forEach((t, r) => {
                    var s = a == null || i ? r : String(Po(t, a, null)),
                        c = Po(t, e.dataKey, 0),
                        l = o.has(s) ? o.get(s) : {};
                    (Object.assign(l, { [n]: c }), o.set(s, l));
                });
            }
        }),
        Array.from(o.values())
    );
}
function cp(e) {
    return `stackId` in e && e.stackId != null && e.dataKey != null;
}
var lp = (e, t) =>
    e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
function up(e, t) {
    return Array.isArray(e) &&
        Array.isArray(t) &&
        e.length === 0 &&
        t.length === 0
        ? !0
        : e === t;
}
function dp(e, t) {
    if (e.length === t.length) {
        for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
        return !0;
    }
    return !1;
}
var fp = (e) => {
        var t = H(e);
        return t === `horizontal`
            ? `xAxis`
            : t === `vertical`
              ? `yAxis`
              : t === `centric`
                ? `angleAxis`
                : `radiusAxis`;
    },
    pp = (e) => e.tooltip.settings.axisId;
function mp(e) {
    if (e != null) {
        var t = e.ticks,
            n = e.bandwidth,
            r = e.range(),
            i = [Math.min(...r), Math.max(...r)];
        return {
            domain: () => e.domain(),
            range: (function (e) {
                function t() {
                    return e.apply(this, arguments);
                }
                return (
                    (t.toString = function () {
                        return e.toString();
                    }),
                    t
                );
            })(() => i),
            rangeMin: () => i[0],
            rangeMax: () => i[1],
            isInRange(e) {
                var t = i[0],
                    n = i[1];
                return t <= n ? e >= t && e <= n : e >= n && e <= t;
            },
            bandwidth: n ? () => n.call(e) : void 0,
            ticks: t ? (n) => t.call(e, n) : void 0,
            map: (t, n) => {
                var r = e(t);
                if (r != null) {
                    if (e.bandwidth && n != null && n.position) {
                        var i = e.bandwidth();
                        switch (n.position) {
                            case `middle`:
                                r += i / 2;
                                break;
                            case `end`:
                                r += i;
                        }
                    }
                    return r;
                }
            },
        };
    }
}
var hp = (e, t) => {
    if (t != null)
        switch (e) {
            case `linear`:
                if (!mf(t)) {
                    for (var n, r, i = 0; i < t.length; i++) {
                        var a = t[i];
                        B(a) &&
                            ((n === void 0 || a < n) && (n = a),
                            (r === void 0 || a > r) && (r = a));
                    }
                    return n !== void 0 && r !== void 0 ? [n, r] : void 0;
                }
                return t;
            default:
                return t;
        }
};
function gp(e, t) {
    return e == null || t == null
        ? NaN
        : e < t
          ? -1
          : e > t
            ? 1
            : e >= t
              ? 0
              : NaN;
}
function _p(e, t) {
    return e == null || t == null
        ? NaN
        : t < e
          ? -1
          : t > e
            ? 1
            : t >= e
              ? 0
              : NaN;
}
function vp(e) {
    let t, n, r;
    e.length === 2
        ? ((t = e === gp || e === _p ? e : yp), (n = e), (r = e))
        : ((t = gp), (n = (t, n) => gp(e(t), n)), (r = (t, n) => e(t) - n));
    function i(e, r, i = 0, a = e.length) {
        if (i < a) {
            if (t(r, r) !== 0) return a;
            do {
                let t = (i + a) >>> 1;
                n(e[t], r) < 0 ? (i = t + 1) : (a = t);
            } while (i < a);
        }
        return i;
    }
    function a(e, r, i = 0, a = e.length) {
        if (i < a) {
            if (t(r, r) !== 0) return a;
            do {
                let t = (i + a) >>> 1;
                n(e[t], r) <= 0 ? (i = t + 1) : (a = t);
            } while (i < a);
        }
        return i;
    }
    function o(e, t, n = 0, a = e.length) {
        let o = i(e, t, n, a - 1);
        return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
    }
    return { left: i, center: o, right: a };
}
function yp() {
    return 0;
}
function bp(e) {
    return e === null ? NaN : +e;
}
function* xp(e, t) {
    if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (yield t);
    else {
        let n = -1;
        for (let r of e)
            (r = t(r, ++n, e)) != null && (r = +r) >= r && (yield r);
    }
}
var Sp = vp(gp),
    Cp = Sp.right;
(Sp.left, vp(bp).center);
var wp = class extends Map {
    constructor(e, t = Op) {
        if (
            (super(),
            Object.defineProperties(this, {
                _intern: { value: new Map() },
                _key: { value: t },
            }),
            e != null)
        )
            for (let [t, n] of e) this.set(t, n);
    }
    get(e) {
        return super.get(Tp(this, e));
    }
    has(e) {
        return super.has(Tp(this, e));
    }
    set(e, t) {
        return super.set(Ep(this, e), t);
    }
    delete(e) {
        return super.delete(Dp(this, e));
    }
};
function Tp({ _intern: e, _key: t }, n) {
    let r = t(n);
    return e.has(r) ? e.get(r) : n;
}
function Ep({ _intern: e, _key: t }, n) {
    let r = t(n);
    return e.has(r) ? e.get(r) : (e.set(r, n), n);
}
function Dp({ _intern: e, _key: t }, n) {
    let r = t(n);
    return (e.has(r) && ((n = e.get(r)), e.delete(r)), n);
}
function Op(e) {
    return typeof e == `object` && e ? e.valueOf() : e;
}
function kp(e = gp) {
    if (e === gp) return Ap;
    if (typeof e != `function`) throw TypeError(`compare is not a function`);
    return (t, n) => {
        let r = e(t, n);
        return r || r === 0 ? r : (e(n, n) === 0) - (e(t, t) === 0);
    };
}
function Ap(e, t) {
    return (
        (e == null || !(e >= e)) - (t == null || !(t >= t)) ||
        (e < t ? -1 : +(e > t))
    );
}
Array.prototype.slice;
var jp = Math.sqrt(50),
    Mp = Math.sqrt(10),
    Np = Math.sqrt(2);
function Pp(e, t, n) {
    let r = (t - e) / Math.max(0, n),
        i = Math.floor(Math.log10(r)),
        a = r / 10 ** i,
        o = a >= jp ? 10 : a >= Mp ? 5 : a >= Np ? 2 : 1,
        s,
        c,
        l;
    return (
        i < 0
            ? ((l = 10 ** -i / o),
              (s = Math.round(e * l)),
              (c = Math.round(t * l)),
              s / l < e && ++s,
              c / l > t && --c,
              (l = -l))
            : ((l = 10 ** i * o),
              (s = Math.round(e / l)),
              (c = Math.round(t / l)),
              s * l < e && ++s,
              c * l > t && --c),
        c < s && 0.5 <= n && n < 2 ? Pp(e, t, n * 2) : [s, c, l]
    );
}
function Fp(e, t, n) {
    if (((t = +t), (e = +e), (n = +n), !(n > 0))) return [];
    if (e === t) return [e];
    let r = t < e,
        [i, a, o] = r ? Pp(t, e, n) : Pp(e, t, n);
    if (!(a >= i)) return [];
    let s = a - i + 1,
        c = Array(s);
    if (r) {
        if (o < 0) for (let e = 0; e < s; ++e) c[e] = (a - e) / -o;
        else for (let e = 0; e < s; ++e) c[e] = (a - e) * o;
    } else if (o < 0) for (let e = 0; e < s; ++e) c[e] = (i + e) / -o;
    else for (let e = 0; e < s; ++e) c[e] = (i + e) * o;
    return c;
}
function Ip(e, t, n) {
    return ((t = +t), (e = +e), (n = +n), Pp(e, t, n)[2]);
}
function Lp(e, t, n) {
    ((t = +t), (e = +e), (n = +n));
    let r = t < e,
        i = r ? Ip(t, e, n) : Ip(e, t, n);
    return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function Rp(e, t) {
    let n;
    if (t === void 0)
        for (let t of e)
            t != null && (n < t || (n === void 0 && t >= t)) && (n = t);
    else {
        let r = -1;
        for (let i of e)
            (i = t(i, ++r, e)) != null &&
                (n < i || (n === void 0 && i >= i)) &&
                (n = i);
    }
    return n;
}
function zp(e, t) {
    let n;
    if (t === void 0)
        for (let t of e)
            t != null && (n > t || (n === void 0 && t >= t)) && (n = t);
    else {
        let r = -1;
        for (let i of e)
            (i = t(i, ++r, e)) != null &&
                (n > i || (n === void 0 && i >= i)) &&
                (n = i);
    }
    return n;
}
function Bp(e, t, n = 0, r = 1 / 0, i) {
    if (
        ((t = Math.floor(t)),
        (n = Math.floor(Math.max(0, n))),
        (r = Math.floor(Math.min(e.length - 1, r))),
        !(n <= t && t <= r))
    )
        return e;
    for (i = i === void 0 ? Ap : kp(i); r > n;) {
        if (r - n > 600) {
            let a = r - n + 1,
                o = t - n + 1,
                s = Math.log(a),
                c = 0.5 * Math.exp((2 * s) / 3),
                l =
                    0.5 *
                    Math.sqrt((s * c * (a - c)) / a) *
                    (o - a / 2 < 0 ? -1 : 1),
                u = Math.max(n, Math.floor(t - (o * c) / a + l)),
                d = Math.min(r, Math.floor(t + ((a - o) * c) / a + l));
            Bp(e, t, u, d, i);
        }
        let a = e[t],
            o = n,
            s = r;
        for (Vp(e, n, t), i(e[r], a) > 0 && Vp(e, n, r); o < s;) {
            for (Vp(e, o, s), ++o, --s; i(e[o], a) < 0;) ++o;
            for (; i(e[s], a) > 0;) --s;
        }
        (i(e[n], a) === 0 ? Vp(e, n, s) : (++s, Vp(e, s, r)),
            s <= t && (n = s + 1),
            t <= s && (r = s - 1));
    }
    return e;
}
function Vp(e, t, n) {
    let r = e[t];
    ((e[t] = e[n]), (e[n] = r));
}
function Hp(e, t, n) {
    if (
        ((e = Float64Array.from(xp(e, n))), (r = e.length) && !isNaN((t = +t)))
    ) {
        if (t <= 0 || r < 2) return zp(e);
        if (t >= 1) return Rp(e);
        var r,
            i = (r - 1) * t,
            a = Math.floor(i),
            o = Rp(Bp(e, a).subarray(0, a + 1));
        return o + (zp(e.subarray(a + 1)) - o) * (i - a);
    }
}
function Up(e, t, n = bp) {
    if ((r = e.length) && !isNaN((t = +t))) {
        if (t <= 0 || r < 2) return +n(e[0], 0, e);
        if (t >= 1) return +n(e[r - 1], r - 1, e);
        var r,
            i = (r - 1) * t,
            a = Math.floor(i),
            o = +n(e[a], a, e);
        return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
    }
}
function Wp(e, t, n) {
    ((e = +e),
        (t = +t),
        (n =
            (i = arguments.length) < 2
                ? ((t = e), (e = 0), 1)
                : i < 3
                  ? 1
                  : +n));
    for (
        var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i);
        ++r < i;
    )
        a[r] = e + r * n;
    return a;
}
function Gp(e, t, n) {
    ((e.prototype = t.prototype = n), (n.constructor = e));
}
function Kp(e, t) {
    var n = Object.create(e.prototype);
    for (var r in t) n[r] = t[r];
    return n;
}
function qp() {}
var Jp = 0.7,
    Yp = 1 / Jp,
    Xp = `\\s*([+-]?\\d+)\\s*`,
    Zp = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,
    Qp = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,
    $p = /^#([0-9a-f]{3,8})$/,
    em = RegExp(`^rgb\\(${Xp},${Xp},${Xp}\\)$`),
    tm = RegExp(`^rgb\\(${Qp},${Qp},${Qp}\\)$`),
    nm = RegExp(`^rgba\\(${Xp},${Xp},${Xp},${Zp}\\)$`),
    rm = RegExp(`^rgba\\(${Qp},${Qp},${Qp},${Zp}\\)$`),
    im = RegExp(`^hsl\\(${Zp},${Qp},${Qp}\\)$`),
    am = RegExp(`^hsla\\(${Zp},${Qp},${Qp},${Zp}\\)$`),
    om = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074,
    };
Gp(qp, dm, {
    copy(e) {
        return Object.assign(new this.constructor(), this, e);
    },
    displayable() {
        return this.rgb().displayable();
    },
    hex: sm,
    formatHex: sm,
    formatHex8: cm,
    formatHsl: lm,
    formatRgb: um,
    toString: um,
});
function sm() {
    return this.rgb().formatHex();
}
function cm() {
    return this.rgb().formatHex8();
}
function lm() {
    return wm(this).formatHsl();
}
function um() {
    return this.rgb().formatRgb();
}
function dm(e) {
    var t, n;
    return (
        (e = (e + ``).trim().toLowerCase()),
        (t = $p.exec(e))
            ? ((n = t[1].length),
              (t = parseInt(t[1], 16)),
              n === 6
                  ? fm(t)
                  : n === 3
                    ? new gm(
                          ((t >> 8) & 15) | ((t >> 4) & 240),
                          ((t >> 4) & 15) | (t & 240),
                          ((t & 15) << 4) | (t & 15),
                          1,
                      )
                    : n === 8
                      ? pm(
                            (t >> 24) & 255,
                            (t >> 16) & 255,
                            (t >> 8) & 255,
                            (t & 255) / 255,
                        )
                      : n === 4
                        ? pm(
                              ((t >> 12) & 15) | ((t >> 8) & 240),
                              ((t >> 8) & 15) | ((t >> 4) & 240),
                              ((t >> 4) & 15) | (t & 240),
                              (((t & 15) << 4) | (t & 15)) / 255,
                          )
                        : null)
            : (t = em.exec(e))
              ? new gm(t[1], t[2], t[3], 1)
              : (t = tm.exec(e))
                ? new gm(
                      (t[1] * 255) / 100,
                      (t[2] * 255) / 100,
                      (t[3] * 255) / 100,
                      1,
                  )
                : (t = nm.exec(e))
                  ? pm(t[1], t[2], t[3], t[4])
                  : (t = rm.exec(e))
                    ? pm(
                          (t[1] * 255) / 100,
                          (t[2] * 255) / 100,
                          (t[3] * 255) / 100,
                          t[4],
                      )
                    : (t = im.exec(e))
                      ? Cm(t[1], t[2] / 100, t[3] / 100, 1)
                      : (t = am.exec(e))
                        ? Cm(t[1], t[2] / 100, t[3] / 100, t[4])
                        : om.hasOwnProperty(e)
                          ? fm(om[e])
                          : e === `transparent`
                            ? new gm(NaN, NaN, NaN, 0)
                            : null
    );
}
function fm(e) {
    return new gm((e >> 16) & 255, (e >> 8) & 255, e & 255, 1);
}
function pm(e, t, n, r) {
    return (r <= 0 && (e = t = n = NaN), new gm(e, t, n, r));
}
function mm(e) {
    return (
        e instanceof qp || (e = dm(e)),
        e ? ((e = e.rgb()), new gm(e.r, e.g, e.b, e.opacity)) : new gm()
    );
}
function hm(e, t, n, r) {
    return arguments.length === 1 ? mm(e) : new gm(e, t, n, r ?? 1);
}
function gm(e, t, n, r) {
    ((this.r = +e), (this.g = +t), (this.b = +n), (this.opacity = +r));
}
Gp(
    gm,
    hm,
    Kp(qp, {
        brighter(e) {
            return (
                (e = e == null ? Yp : Yp ** +e),
                new gm(this.r * e, this.g * e, this.b * e, this.opacity)
            );
        },
        darker(e) {
            return (
                (e = e == null ? Jp : Jp ** +e),
                new gm(this.r * e, this.g * e, this.b * e, this.opacity)
            );
        },
        rgb() {
            return this;
        },
        clamp() {
            return new gm(xm(this.r), xm(this.g), xm(this.b), bm(this.opacity));
        },
        displayable() {
            return (
                -0.5 <= this.r &&
                this.r < 255.5 &&
                -0.5 <= this.g &&
                this.g < 255.5 &&
                -0.5 <= this.b &&
                this.b < 255.5 &&
                0 <= this.opacity &&
                this.opacity <= 1
            );
        },
        hex: _m,
        formatHex: _m,
        formatHex8: vm,
        formatRgb: ym,
        toString: ym,
    }),
);
function _m() {
    return `#${Sm(this.r)}${Sm(this.g)}${Sm(this.b)}`;
}
function vm() {
    return `#${Sm(this.r)}${Sm(this.g)}${Sm(this.b)}${Sm((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ym() {
    let e = bm(this.opacity);
    return `${e === 1 ? `rgb(` : `rgba(`}${xm(this.r)}, ${xm(this.g)}, ${xm(this.b)}${e === 1 ? `)` : `, ${e})`}`;
}
function bm(e) {
    return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function xm(e) {
    return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Sm(e) {
    return ((e = xm(e)), (e < 16 ? `0` : ``) + e.toString(16));
}
function Cm(e, t, n, r) {
    return (
        r <= 0
            ? (e = t = n = NaN)
            : n <= 0 || n >= 1
              ? (e = t = NaN)
              : t <= 0 && (e = NaN),
        new Em(e, t, n, r)
    );
}
function wm(e) {
    if (e instanceof Em) return new Em(e.h, e.s, e.l, e.opacity);
    if ((e instanceof qp || (e = dm(e)), !e)) return new Em();
    if (e instanceof Em) return e;
    e = e.rgb();
    var t = e.r / 255,
        n = e.g / 255,
        r = e.b / 255,
        i = Math.min(t, n, r),
        a = Math.max(t, n, r),
        o = NaN,
        s = a - i,
        c = (a + i) / 2;
    return (
        s
            ? ((o =
                  t === a
                      ? (n - r) / s + (n < r) * 6
                      : n === a
                        ? (r - t) / s + 2
                        : (t - n) / s + 4),
              (s /= c < 0.5 ? a + i : 2 - a - i),
              (o *= 60))
            : (s = c > 0 && c < 1 ? 0 : o),
        new Em(o, s, c, e.opacity)
    );
}
function Tm(e, t, n, r) {
    return arguments.length === 1 ? wm(e) : new Em(e, t, n, r ?? 1);
}
function Em(e, t, n, r) {
    ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
Gp(
    Em,
    Tm,
    Kp(qp, {
        brighter(e) {
            return (
                (e = e == null ? Yp : Yp ** +e),
                new Em(this.h, this.s, this.l * e, this.opacity)
            );
        },
        darker(e) {
            return (
                (e = e == null ? Jp : Jp ** +e),
                new Em(this.h, this.s, this.l * e, this.opacity)
            );
        },
        rgb() {
            var e = (this.h % 360) + (this.h < 0) * 360,
                t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
                n = this.l,
                r = n + (n < 0.5 ? n : 1 - n) * t,
                i = 2 * n - r;
            return new gm(
                km(e >= 240 ? e - 240 : e + 120, i, r),
                km(e, i, r),
                km(e < 120 ? e + 240 : e - 120, i, r),
                this.opacity,
            );
        },
        clamp() {
            return new Em(Dm(this.h), Om(this.s), Om(this.l), bm(this.opacity));
        },
        displayable() {
            return (
                ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
                0 <= this.l &&
                this.l <= 1 &&
                0 <= this.opacity &&
                this.opacity <= 1
            );
        },
        formatHsl() {
            let e = bm(this.opacity);
            return `${e === 1 ? `hsl(` : `hsla(`}${Dm(this.h)}, ${Om(this.s) * 100}%, ${Om(this.l) * 100}%${e === 1 ? `)` : `, ${e})`}`;
        },
    }),
);
function Dm(e) {
    return ((e = (e || 0) % 360), e < 0 ? e + 360 : e);
}
function Om(e) {
    return Math.max(0, Math.min(1, e || 0));
}
function km(e, t, n) {
    return (
        (e < 60
            ? t + ((n - t) * e) / 60
            : e < 180
              ? n
              : e < 240
                ? t + ((n - t) * (240 - e)) / 60
                : t) * 255
    );
}
var Am = Math.PI / 180,
    jm = 180 / Math.PI,
    Mm = 18,
    Nm = 0.96422,
    Pm = 1,
    Fm = 0.82521,
    Im = 4 / 29,
    Lm = 6 / 29,
    Rm = 3 * Lm * Lm,
    zm = Lm * Lm * Lm;
function Bm(e) {
    if (e instanceof Hm) return new Hm(e.l, e.a, e.b, e.opacity);
    if (e instanceof Ym) return Xm(e);
    e instanceof gm || (e = mm(e));
    var t = Km(e.r),
        n = Km(e.g),
        r = Km(e.b),
        i = Um((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / Pm),
        a,
        o;
    return (
        t === n && n === r
            ? (a = o = i)
            : ((a = Um((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / Nm)),
              (o = Um((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / Fm))),
        new Hm(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity)
    );
}
function Vm(e, t, n, r) {
    return arguments.length === 1 ? Bm(e) : new Hm(e, t, n, r ?? 1);
}
function Hm(e, t, n, r) {
    ((this.l = +e), (this.a = +t), (this.b = +n), (this.opacity = +r));
}
Gp(
    Hm,
    Vm,
    Kp(qp, {
        brighter(e) {
            return new Hm(this.l + Mm * (e ?? 1), this.a, this.b, this.opacity);
        },
        darker(e) {
            return new Hm(this.l - Mm * (e ?? 1), this.a, this.b, this.opacity);
        },
        rgb() {
            var e = (this.l + 16) / 116,
                t = isNaN(this.a) ? e : e + this.a / 500,
                n = isNaN(this.b) ? e : e - this.b / 200;
            return (
                (t = Nm * Wm(t)),
                (e = Pm * Wm(e)),
                (n = Fm * Wm(n)),
                new gm(
                    Gm(3.1338561 * t - 1.6168667 * e - 0.4906146 * n),
                    Gm(-0.9787684 * t + 1.9161415 * e + 0.033454 * n),
                    Gm(0.0719453 * t - 0.2289914 * e + 1.4052427 * n),
                    this.opacity,
                )
            );
        },
    }),
);
function Um(e) {
    return e > zm ? e ** (1 / 3) : e / Rm + Im;
}
function Wm(e) {
    return e > Lm ? e * e * e : Rm * (e - Im);
}
function Gm(e) {
    return 255 * (e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055);
}
function Km(e) {
    return (e /= 255) <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
function qm(e) {
    if (e instanceof Ym) return new Ym(e.h, e.c, e.l, e.opacity);
    if ((e instanceof Hm || (e = Bm(e)), e.a === 0 && e.b === 0))
        return new Ym(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
    var t = Math.atan2(e.b, e.a) * jm;
    return new Ym(
        t < 0 ? t + 360 : t,
        Math.sqrt(e.a * e.a + e.b * e.b),
        e.l,
        e.opacity,
    );
}
function Jm(e, t, n, r) {
    return arguments.length === 1 ? qm(e) : new Ym(e, t, n, r ?? 1);
}
function Ym(e, t, n, r) {
    ((this.h = +e), (this.c = +t), (this.l = +n), (this.opacity = +r));
}
function Xm(e) {
    if (isNaN(e.h)) return new Hm(e.l, 0, 0, e.opacity);
    var t = e.h * Am;
    return new Hm(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Gp(
    Ym,
    Jm,
    Kp(qp, {
        brighter(e) {
            return new Ym(this.h, this.c, this.l + Mm * (e ?? 1), this.opacity);
        },
        darker(e) {
            return new Ym(this.h, this.c, this.l - Mm * (e ?? 1), this.opacity);
        },
        rgb() {
            return Xm(this).rgb();
        },
    }),
);
var Zm = -0.14861,
    Qm = 1.78277,
    $m = -0.29227,
    eh = -0.90649,
    th = 1.97294,
    nh = th * eh,
    rh = th * Qm,
    ih = Qm * $m - eh * Zm;
function ah(e) {
    if (e instanceof sh) return new sh(e.h, e.s, e.l, e.opacity);
    e instanceof gm || (e = mm(e));
    var t = e.r / 255,
        n = e.g / 255,
        r = e.b / 255,
        i = (ih * r + nh * t - rh * n) / (ih + nh - rh),
        a = r - i,
        o = (th * (n - i) - $m * a) / eh,
        s = Math.sqrt(o * o + a * a) / (th * i * (1 - i)),
        c = s ? Math.atan2(o, a) * jm - 120 : NaN;
    return new sh(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function oh(e, t, n, r) {
    return arguments.length === 1 ? ah(e) : new sh(e, t, n, r ?? 1);
}
function sh(e, t, n, r) {
    ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
Gp(
    sh,
    oh,
    Kp(qp, {
        brighter(e) {
            return (
                (e = e == null ? Yp : Yp ** +e),
                new sh(this.h, this.s, this.l * e, this.opacity)
            );
        },
        darker(e) {
            return (
                (e = e == null ? Jp : Jp ** +e),
                new sh(this.h, this.s, this.l * e, this.opacity)
            );
        },
        rgb() {
            var e = isNaN(this.h) ? 0 : (this.h + 120) * Am,
                t = +this.l,
                n = isNaN(this.s) ? 0 : this.s * t * (1 - t),
                r = Math.cos(e),
                i = Math.sin(e);
            return new gm(
                255 * (t + n * (Zm * r + Qm * i)),
                255 * (t + n * ($m * r + eh * i)),
                255 * (t + th * r * n),
                this.opacity,
            );
        },
    }),
);
var ch = (e) => () => e;
function lh(e, t) {
    return function (n) {
        return e + n * t;
    };
}
function uh(e, t, n) {
    return (
        (e **= +n),
        (t = t ** +n - e),
        (n = 1 / n),
        function (r) {
            return (e + r * t) ** +n;
        }
    );
}
function dh(e, t) {
    var n = t - e;
    return n
        ? lh(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n)
        : ch(isNaN(e) ? t : e);
}
function fh(e) {
    return (e = +e) == 1
        ? ph
        : function (t, n) {
              return n - t ? uh(t, n, e) : ch(isNaN(t) ? n : t);
          };
}
function ph(e, t) {
    var n = t - e;
    return n ? lh(e, n) : ch(isNaN(e) ? t : e);
}
var mh = (function e(t) {
    var n = fh(t);
    function r(e, t) {
        var r = n((e = hm(e)).r, (t = hm(t)).r),
            i = n(e.g, t.g),
            a = n(e.b, t.b),
            o = ph(e.opacity, t.opacity);
        return function (t) {
            return (
                (e.r = r(t)),
                (e.g = i(t)),
                (e.b = a(t)),
                (e.opacity = o(t)),
                e + ``
            );
        };
    }
    return ((r.gamma = e), r);
})(1);
function hh(e, t) {
    t ||= [];
    var n = e ? Math.min(t.length, e.length) : 0,
        r = t.slice(),
        i;
    return function (a) {
        for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
        return r;
    };
}
function gh(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function _h(e, t) {
    for (
        var n = t ? t.length : 0,
            r = e ? Math.min(n, e.length) : 0,
            i = Array(r),
            a = Array(n),
            o = 0;
        o < r;
        ++o
    )
        i[o] = Eh(e[o], t[o]);
    for (; o < n; ++o) a[o] = t[o];
    return function (e) {
        for (o = 0; o < r; ++o) a[o] = i[o](e);
        return a;
    };
}
function vh(e, t) {
    var n = new Date();
    return (
        (e = +e),
        (t = +t),
        function (r) {
            return (n.setTime(e * (1 - r) + t * r), n);
        }
    );
}
function yh(e, t) {
    return (
        (e = +e),
        (t = +t),
        function (n) {
            return e * (1 - n) + t * n;
        }
    );
}
function bh(e, t) {
    var n = {},
        r = {},
        i;
    for (i in ((typeof e == `object` && e) || (e = {}),
    (typeof t == `object` && t) || (t = {}),
    t))
        i in e ? (n[i] = Eh(e[i], t[i])) : (r[i] = t[i]);
    return function (e) {
        for (i in n) r[i] = n[i](e);
        return r;
    };
}
var xh = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    Sh = new RegExp(xh.source, `g`);
function Ch(e) {
    return function () {
        return e;
    };
}
function wh(e) {
    return function (t) {
        return e(t) + ``;
    };
}
function Th(e, t) {
    var n = (xh.lastIndex = Sh.lastIndex = 0),
        r,
        i,
        a,
        o = -1,
        s = [],
        c = [];
    for (e += ``, t += ``; (r = xh.exec(e)) && (i = Sh.exec(t));)
        ((a = i.index) > n &&
            ((a = t.slice(n, a)), s[o] ? (s[o] += a) : (s[++o] = a)),
            (r = r[0]) === (i = i[0])
                ? s[o]
                    ? (s[o] += i)
                    : (s[++o] = i)
                : ((s[++o] = null), c.push({ i: o, x: yh(r, i) })),
            (n = Sh.lastIndex));
    return (
        n < t.length && ((a = t.slice(n)), s[o] ? (s[o] += a) : (s[++o] = a)),
        s.length < 2
            ? c[0]
                ? wh(c[0].x)
                : Ch(t)
            : ((t = c.length),
              function (e) {
                  for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
                  return s.join(``);
              })
    );
}
function Eh(e, t) {
    var n = typeof t,
        r;
    return t == null || n === `boolean`
        ? ch(t)
        : (n === `number`
              ? yh
              : n === `string`
                ? (r = dm(t))
                    ? ((t = r), mh)
                    : Th
                : t instanceof dm
                  ? mh
                  : t instanceof Date
                    ? vh
                    : gh(t)
                      ? hh
                      : Array.isArray(t)
                        ? _h
                        : (typeof t.valueOf != `function` &&
                                typeof t.toString != `function`) ||
                            isNaN(t)
                          ? bh
                          : yh)(e, t);
}
function Dh(e, t) {
    return (
        (e = +e),
        (t = +t),
        function (n) {
            return Math.round(e * (1 - n) + t * n);
        }
    );
}
var Oh = 1e-12;
function kh(e) {
    return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Ah(e) {
    return ((e = Math.exp(e)) - 1 / e) / 2;
}
function jh(e) {
    return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
(function e(t, n, r) {
    function i(e, i) {
        var a = e[0],
            o = e[1],
            s = e[2],
            c = i[0],
            l = i[1],
            u = i[2],
            d = c - a,
            f = l - o,
            p = d * d + f * f,
            m,
            h;
        if (p < Oh)
            ((h = Math.log(u / s) / t),
                (m = function (e) {
                    return [a + e * d, o + e * f, s * Math.exp(t * e * h)];
                }));
        else {
            var g = Math.sqrt(p),
                _ = (u * u - s * s + r * p) / (2 * s * n * g),
                v = (u * u - s * s - r * p) / (2 * u * n * g),
                y = Math.log(Math.sqrt(_ * _ + 1) - _);
            ((h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t),
                (m = function (e) {
                    var r = e * h,
                        i = kh(y),
                        c = (s / (n * g)) * (i * jh(t * r + y) - Ah(y));
                    return [a + c * d, o + c * f, (s * i) / kh(t * r + y)];
                }));
        }
        return ((m.duration = (Math.abs(h) * 1e3 * t) / Math.SQRT2), m);
    }
    return (
        (i.rho = function (t) {
            var n = Math.max(0.001, +t),
                r = n * n;
            return e(n, r, r * r);
        }),
        i
    );
})(Math.SQRT2, 2, 4);
function Mh(e) {
    return (function t(n) {
        n = +n;
        function r(t, r) {
            var i = e((t = oh(t)).h, (r = oh(r)).h),
                a = ph(t.s, r.s),
                o = ph(t.l, r.l),
                s = ph(t.opacity, r.opacity);
            return function (e) {
                return (
                    (t.h = i(e)),
                    (t.s = a(e)),
                    (t.l = o(e ** +n)),
                    (t.opacity = s(e)),
                    t + ``
                );
            };
        }
        return ((r.gamma = t), r);
    })(1);
}
(Mh(dh), Mh(ph));
function Nh(e, t) {
    t === void 0 && ((t = e), (e = Eh));
    for (
        var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r);
        n < r;
    )
        a[n] = e(i, (i = t[++n]));
    return function (e) {
        var t = Math.max(0, Math.min(r - 1, Math.floor((e *= r))));
        return a[t](e - t);
    };
}
function Ph(e) {
    return Math.abs((e = Math.round(e))) >= 1e21
        ? e.toLocaleString(`en`).replace(/,/g, ``)
        : e.toString(10);
}
function Fh(e, t) {
    if (!isFinite(e) || e === 0) return null;
    var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf(`e`),
        r = e.slice(0, n);
    return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
function Ih(e) {
    return ((e = Fh(Math.abs(e))), e ? e[1] : NaN);
}
function Lh(e, t) {
    return function (n, r) {
        for (
            var i = n.length, a = [], o = 0, s = e[0], c = 0;
            i > 0 &&
            s > 0 &&
            (c + s + 1 > r && (s = Math.max(1, r - c)),
            a.push(n.substring((i -= s), i + s)),
            !((c += s + 1) > r));
        )
            s = e[(o = (o + 1) % e.length)];
        return a.reverse().join(t);
    };
}
function Rh(e) {
    return function (t) {
        return t.replace(/[0-9]/g, function (t) {
            return e[+t];
        });
    };
}
var zh =
    /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Bh(e) {
    if (!(t = zh.exec(e))) throw Error(`invalid format: ` + e);
    var t;
    return new Vh({
        fill: t[1],
        align: t[2],
        sign: t[3],
        symbol: t[4],
        zero: t[5],
        width: t[6],
        comma: t[7],
        precision: t[8] && t[8].slice(1),
        trim: t[9],
        type: t[10],
    });
}
Bh.prototype = Vh.prototype;
function Vh(e) {
    ((this.fill = e.fill === void 0 ? ` ` : e.fill + ``),
        (this.align = e.align === void 0 ? `>` : e.align + ``),
        (this.sign = e.sign === void 0 ? `-` : e.sign + ``),
        (this.symbol = e.symbol === void 0 ? `` : e.symbol + ``),
        (this.zero = !!e.zero),
        (this.width = e.width === void 0 ? void 0 : +e.width),
        (this.comma = !!e.comma),
        (this.precision = e.precision === void 0 ? void 0 : +e.precision),
        (this.trim = !!e.trim),
        (this.type = e.type === void 0 ? `` : e.type + ``));
}
Vh.prototype.toString = function () {
    return (
        this.fill +
        this.align +
        this.sign +
        this.symbol +
        (this.zero ? `0` : ``) +
        (this.width === void 0 ? `` : Math.max(1, this.width | 0)) +
        (this.comma ? `,` : ``) +
        (this.precision === void 0
            ? ``
            : `.` + Math.max(0, this.precision | 0)) +
        (this.trim ? `~` : ``) +
        this.type
    );
};
function Hh(e) {
    out: for (var t = e.length, n = 1, r = -1, i; n < t; ++n)
        switch (e[n]) {
            case `.`:
                r = i = n;
                break;
            case `0`:
                (r === 0 && (r = n), (i = n));
                break;
            default:
                if (!+e[n]) break out;
                r > 0 && (r = 0);
        }
    return r > 0 ? e.slice(0, r) + e.slice(i + 1) : e;
}
var Uh;
function Wh(e, t) {
    var n = Fh(e, t);
    if (!n) return ((Uh = void 0), e.toPrecision(t));
    var r = n[0],
        i = n[1],
        a = i - (Uh = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1,
        o = r.length;
    return a === o
        ? r
        : a > o
          ? r + Array(a - o + 1).join(`0`)
          : a > 0
            ? r.slice(0, a) + `.` + r.slice(a)
            : `0.` + Array(1 - a).join(`0`) + Fh(e, Math.max(0, t + a - 1))[0];
}
function Gh(e, t) {
    var n = Fh(e, t);
    if (!n) return e + ``;
    var r = n[0],
        i = n[1];
    return i < 0
        ? `0.` + Array(-i).join(`0`) + r
        : r.length > i + 1
          ? r.slice(0, i + 1) + `.` + r.slice(i + 1)
          : r + Array(i - r.length + 2).join(`0`);
}
var Kh = {
    '%': (e, t) => (e * 100).toFixed(t),
    b: (e) => Math.round(e).toString(2),
    c: (e) => e + ``,
    d: Ph,
    e: (e, t) => e.toExponential(t),
    f: (e, t) => e.toFixed(t),
    g: (e, t) => e.toPrecision(t),
    o: (e) => Math.round(e).toString(8),
    p: (e, t) => Gh(e * 100, t),
    r: Gh,
    s: Wh,
    X: (e) => Math.round(e).toString(16).toUpperCase(),
    x: (e) => Math.round(e).toString(16),
};
function qh(e) {
    return e;
}
var Jh = Array.prototype.map,
    Yh = [
        `y`,
        `z`,
        `a`,
        `f`,
        `p`,
        `n`,
        `µ`,
        `m`,
        ``,
        `k`,
        `M`,
        `G`,
        `T`,
        `P`,
        `E`,
        `Z`,
        `Y`,
    ];
function Xh(e) {
    var t =
            e.grouping === void 0 || e.thousands === void 0
                ? qh
                : Lh(Jh.call(e.grouping, Number), e.thousands + ``),
        n = e.currency === void 0 ? `` : e.currency[0] + ``,
        r = e.currency === void 0 ? `` : e.currency[1] + ``,
        i = e.decimal === void 0 ? `.` : e.decimal + ``,
        a = e.numerals === void 0 ? qh : Rh(Jh.call(e.numerals, String)),
        o = e.percent === void 0 ? `%` : e.percent + ``,
        s = e.minus === void 0 ? `−` : e.minus + ``,
        c = e.nan === void 0 ? `NaN` : e.nan + ``;
    function l(e, l) {
        e = Bh(e);
        var u = e.fill,
            d = e.align,
            f = e.sign,
            p = e.symbol,
            m = e.zero,
            h = e.width,
            g = e.comma,
            _ = e.precision,
            v = e.trim,
            y = e.type;
        (y === `n`
            ? ((g = !0), (y = `g`))
            : Kh[y] || (_ === void 0 && (_ = 12), (v = !0), (y = `g`)),
            (m || (u === `0` && d === `=`)) &&
                ((m = !0), (u = `0`), (d = `=`)));
        var b =
                (l && l.prefix !== void 0 ? l.prefix : ``) +
                (p === `$`
                    ? n
                    : p === `#` && /[boxX]/.test(y)
                      ? `0` + y.toLowerCase()
                      : ``),
            x =
                (p === `$` ? r : /[%p]/.test(y) ? o : ``) +
                (l && l.suffix !== void 0 ? l.suffix : ``),
            S = Kh[y],
            C = /[defgprs%]/.test(y);
        _ =
            _ === void 0
                ? 6
                : /[gprs]/.test(y)
                  ? Math.max(1, Math.min(21, _))
                  : Math.max(0, Math.min(20, _));
        function w(e) {
            var n = b,
                r = x,
                o,
                l,
                p;
            if (y === `c`) ((r = S(e) + r), (e = ``));
            else {
                e = +e;
                var w = e < 0 || 1 / e < 0;
                if (
                    ((e = isNaN(e) ? c : S(Math.abs(e), _)),
                    v && (e = Hh(e)),
                    w && +e == 0 && f !== `+` && (w = !1),
                    (n =
                        (w
                            ? f === `(`
                                ? f
                                : s
                            : f === `-` || f === `(`
                              ? ``
                              : f) + n),
                    (r =
                        (y === `s` && !isNaN(e) && Uh !== void 0
                            ? Yh[8 + Uh / 3]
                            : ``) +
                        r +
                        (w && f === `(` ? `)` : ``)),
                    C)
                ) {
                    for (o = -1, l = e.length; ++o < l;)
                        if (((p = e.charCodeAt(o)), 48 > p || p > 57)) {
                            ((r =
                                (p === 46 ? i + e.slice(o + 1) : e.slice(o)) +
                                r),
                                (e = e.slice(0, o)));
                            break;
                        }
                }
            }
            g && !m && (e = t(e, 1 / 0));
            var T = n.length + e.length + r.length,
                E = T < h ? Array(h - T + 1).join(u) : ``;
            switch (
                (g &&
                    m &&
                    ((e = t(E + e, E.length ? h - r.length : 1 / 0)), (E = ``)),
                d)
            ) {
                case `<`:
                    e = n + e + r + E;
                    break;
                case `=`:
                    e = n + E + e + r;
                    break;
                case `^`:
                    e =
                        E.slice(0, (T = E.length >> 1)) +
                        n +
                        e +
                        r +
                        E.slice(T);
                    break;
                default:
                    e = E + n + e + r;
            }
            return a(e);
        }
        return (
            (w.toString = function () {
                return e + ``;
            }),
            w
        );
    }
    function u(e, t) {
        var n = Math.max(-8, Math.min(8, Math.floor(Ih(t) / 3))) * 3,
            r = 10 ** -n,
            i = l(((e = Bh(e)), (e.type = `f`), e), { suffix: Yh[8 + n / 3] });
        return function (e) {
            return i(r * e);
        };
    }
    return { format: l, formatPrefix: u };
}
var Zh, Qh, $h;
eg({ thousands: `,`, grouping: [3], currency: [`$`, ``] });
function eg(e) {
    return ((Zh = Xh(e)), (Qh = Zh.format), ($h = Zh.formatPrefix), Zh);
}
function tg(e) {
    return Math.max(0, -Ih(Math.abs(e)));
}
function ng(e, t) {
    return Math.max(
        0,
        Math.max(-8, Math.min(8, Math.floor(Ih(t) / 3))) * 3 - Ih(Math.abs(e)),
    );
}
function rg(e, t) {
    return (
        (e = Math.abs(e)), (t = Math.abs(t) - e), Math.max(0, Ih(t) - Ih(e)) + 1
    );
}
var ig = new Date(),
    ag = new Date();
function q(e, t, n, r) {
    function i(t) {
        return (e((t = arguments.length === 0 ? new Date() : new Date(+t))), t);
    }
    return (
        (i.floor = (t) => (e((t = new Date(+t))), t)),
        (i.ceil = (n) => (e((n = new Date(n - 1))), t(n, 1), e(n), n)),
        (i.round = (e) => {
            let t = i(e),
                n = i.ceil(e);
            return e - t < n - e ? t : n;
        }),
        (i.offset = (e, n) => (
            t((e = new Date(+e)), n == null ? 1 : Math.floor(n)),
            e
        )),
        (i.range = (n, r, a) => {
            let o = [];
            if (
                ((n = i.ceil(n)),
                (a = a == null ? 1 : Math.floor(a)),
                !(n < r) || !(a > 0))
            )
                return o;
            let s;
            do (o.push((s = new Date(+n))), t(n, a), e(n));
            while (s < n && n < r);
            return o;
        }),
        (i.filter = (n) =>
            q(
                (t) => {
                    if (t >= t) for (; e(t), !n(t);) t.setTime(t - 1);
                },
                (e, r) => {
                    if (e >= e) {
                        if (r < 0) for (; ++r <= 0;) for (; t(e, -1), !n(e););
                        else for (; --r >= 0;) for (; t(e, 1), !n(e););
                    }
                },
            )),
        n &&
            ((i.count = (t, r) => (
                ig.setTime(+t),
                ag.setTime(+r),
                e(ig),
                e(ag),
                Math.floor(n(ig, ag))
            )),
            (i.every = (e) => (
                (e = Math.floor(e)),
                !isFinite(e) || !(e > 0)
                    ? null
                    : e > 1
                      ? i.filter(
                            r
                                ? (t) => r(t) % e === 0
                                : (t) => i.count(0, t) % e === 0,
                        )
                      : i
            ))),
        i
    );
}
var og = q(
    () => {},
    (e, t) => {
        e.setTime(+e + t);
    },
    (e, t) => t - e,
);
((og.every = (e) => (
    (e = Math.floor(e)),
    !isFinite(e) || !(e > 0)
        ? null
        : e > 1
          ? q(
                (t) => {
                    t.setTime(Math.floor(t / e) * e);
                },
                (t, n) => {
                    t.setTime(+t + n * e);
                },
                (t, n) => (n - t) / e,
            )
          : og
)),
    og.range);
var sg = 1e3,
    cg = sg * 60,
    lg = cg * 60,
    ug = lg * 24,
    dg = ug * 7,
    fg = ug * 30,
    pg = ug * 365,
    mg = q(
        (e) => {
            e.setTime(e - e.getMilliseconds());
        },
        (e, t) => {
            e.setTime(+e + t * sg);
        },
        (e, t) => (t - e) / sg,
        (e) => e.getUTCSeconds(),
    );
mg.range;
var hg = q(
    (e) => {
        e.setTime(e - e.getMilliseconds() - e.getSeconds() * sg);
    },
    (e, t) => {
        e.setTime(+e + t * cg);
    },
    (e, t) => (t - e) / cg,
    (e) => e.getMinutes(),
);
hg.range;
var gg = q(
    (e) => {
        e.setUTCSeconds(0, 0);
    },
    (e, t) => {
        e.setTime(+e + t * cg);
    },
    (e, t) => (t - e) / cg,
    (e) => e.getUTCMinutes(),
);
gg.range;
var _g = q(
    (e) => {
        e.setTime(
            e - e.getMilliseconds() - e.getSeconds() * sg - e.getMinutes() * cg,
        );
    },
    (e, t) => {
        e.setTime(+e + t * lg);
    },
    (e, t) => (t - e) / lg,
    (e) => e.getHours(),
);
_g.range;
var vg = q(
    (e) => {
        e.setUTCMinutes(0, 0, 0);
    },
    (e, t) => {
        e.setTime(+e + t * lg);
    },
    (e, t) => (t - e) / lg,
    (e) => e.getUTCHours(),
);
vg.range;
var yg = q(
    (e) => e.setHours(0, 0, 0, 0),
    (e, t) => e.setDate(e.getDate() + t),
    (e, t) =>
        (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * cg) / ug,
    (e) => e.getDate() - 1,
);
yg.range;
var bg = q(
    (e) => {
        e.setUTCHours(0, 0, 0, 0);
    },
    (e, t) => {
        e.setUTCDate(e.getUTCDate() + t);
    },
    (e, t) => (t - e) / ug,
    (e) => e.getUTCDate() - 1,
);
bg.range;
var xg = q(
    (e) => {
        e.setUTCHours(0, 0, 0, 0);
    },
    (e, t) => {
        e.setUTCDate(e.getUTCDate() + t);
    },
    (e, t) => (t - e) / ug,
    (e) => Math.floor(e / ug),
);
xg.range;
function Sg(e) {
    return q(
        (t) => {
            (t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)),
                t.setHours(0, 0, 0, 0));
        },
        (e, t) => {
            e.setDate(e.getDate() + t * 7);
        },
        (e, t) =>
            (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * cg) / dg,
    );
}
var Cg = Sg(0),
    wg = Sg(1),
    Tg = Sg(2),
    Eg = Sg(3),
    Dg = Sg(4),
    Og = Sg(5),
    kg = Sg(6);
(Cg.range, wg.range, Tg.range, Eg.range, Dg.range, Og.range, kg.range);
function Ag(e) {
    return q(
        (t) => {
            (t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)),
                t.setUTCHours(0, 0, 0, 0));
        },
        (e, t) => {
            e.setUTCDate(e.getUTCDate() + t * 7);
        },
        (e, t) => (t - e) / dg,
    );
}
var jg = Ag(0),
    Mg = Ag(1),
    Ng = Ag(2),
    Pg = Ag(3),
    Fg = Ag(4),
    Ig = Ag(5),
    Lg = Ag(6);
(jg.range, Mg.range, Ng.range, Pg.range, Fg.range, Ig.range, Lg.range);
var Rg = q(
    (e) => {
        (e.setDate(1), e.setHours(0, 0, 0, 0));
    },
    (e, t) => {
        e.setMonth(e.getMonth() + t);
    },
    (e, t) =>
        t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12,
    (e) => e.getMonth(),
);
Rg.range;
var zg = q(
    (e) => {
        (e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0));
    },
    (e, t) => {
        e.setUTCMonth(e.getUTCMonth() + t);
    },
    (e, t) =>
        t.getUTCMonth() -
        e.getUTCMonth() +
        (t.getUTCFullYear() - e.getUTCFullYear()) * 12,
    (e) => e.getUTCMonth(),
);
zg.range;
var Bg = q(
    (e) => {
        (e.setMonth(0, 1), e.setHours(0, 0, 0, 0));
    },
    (e, t) => {
        e.setFullYear(e.getFullYear() + t);
    },
    (e, t) => t.getFullYear() - e.getFullYear(),
    (e) => e.getFullYear(),
);
((Bg.every = (e) =>
    !isFinite((e = Math.floor(e))) || !(e > 0)
        ? null
        : q(
              (t) => {
                  (t.setFullYear(Math.floor(t.getFullYear() / e) * e),
                      t.setMonth(0, 1),
                      t.setHours(0, 0, 0, 0));
              },
              (t, n) => {
                  t.setFullYear(t.getFullYear() + n * e);
              },
          )),
    Bg.range);
var Vg = q(
    (e) => {
        (e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0));
    },
    (e, t) => {
        e.setUTCFullYear(e.getUTCFullYear() + t);
    },
    (e, t) => t.getUTCFullYear() - e.getUTCFullYear(),
    (e) => e.getUTCFullYear(),
);
((Vg.every = (e) =>
    !isFinite((e = Math.floor(e))) || !(e > 0)
        ? null
        : q(
              (t) => {
                  (t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e),
                      t.setUTCMonth(0, 1),
                      t.setUTCHours(0, 0, 0, 0));
              },
              (t, n) => {
                  t.setUTCFullYear(t.getUTCFullYear() + n * e);
              },
          )),
    Vg.range);
function Hg(e, t, n, r, i, a) {
    let o = [
        [mg, 1, sg],
        [mg, 5, 5 * sg],
        [mg, 15, 15 * sg],
        [mg, 30, 30 * sg],
        [a, 1, cg],
        [a, 5, 5 * cg],
        [a, 15, 15 * cg],
        [a, 30, 30 * cg],
        [i, 1, lg],
        [i, 3, 3 * lg],
        [i, 6, 6 * lg],
        [i, 12, 12 * lg],
        [r, 1, ug],
        [r, 2, 2 * ug],
        [n, 1, dg],
        [t, 1, fg],
        [t, 3, 3 * fg],
        [e, 1, pg],
    ];
    function s(e, t, n) {
        let r = t < e;
        r && ([e, t] = [t, e]);
        let i = n && typeof n.range == `function` ? n : c(e, t, n),
            a = i ? i.range(e, +t + 1) : [];
        return r ? a.reverse() : a;
    }
    function c(t, n, r) {
        let i = Math.abs(n - t) / r,
            a = vp(([, , e]) => e).right(o, i);
        if (a === o.length) return e.every(Lp(t / pg, n / pg, r));
        if (a === 0) return og.every(Math.max(Lp(t, n, r), 1));
        let [s, c] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
        return s.every(c);
    }
    return [s, c];
}
var [Ug, Wg] = Hg(Vg, zg, jg, xg, vg, gg),
    [Gg, Kg] = Hg(Bg, Rg, Cg, yg, _g, hg);
function qg(e) {
    if (0 <= e.y && e.y < 100) {
        var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
        return (t.setFullYear(e.y), t);
    }
    return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Jg(e) {
    if (0 <= e.y && e.y < 100) {
        var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
        return (t.setUTCFullYear(e.y), t);
    }
    return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function Yg(e, t, n) {
    return { y: e, m: t, d: n, H: 0, M: 0, S: 0, L: 0 };
}
function Xg(e) {
    var t = e.dateTime,
        n = e.date,
        r = e.time,
        i = e.periods,
        a = e.days,
        o = e.shortDays,
        s = e.months,
        c = e.shortMonths,
        l = n_(i),
        u = r_(i),
        d = n_(a),
        f = r_(a),
        p = n_(o),
        m = r_(o),
        h = n_(s),
        g = r_(s),
        _ = n_(c),
        v = r_(c),
        y = {
            a: A,
            A: re,
            b: ie,
            B: ae,
            c: null,
            d: w_,
            e: w_,
            f: k_,
            g: B_,
            G: H_,
            H: T_,
            I: E_,
            j: D_,
            L: O_,
            m: A_,
            M: j_,
            p: oe,
            q: se,
            Q: dv,
            s: fv,
            S: M_,
            u: N_,
            U: P_,
            V: I_,
            w: L_,
            W: R_,
            x: null,
            X: null,
            y: z_,
            Y: V_,
            Z: U_,
            '%': uv,
        },
        b = {
            a: ce,
            A: le,
            b: ue,
            B: de,
            c: null,
            d: W_,
            e: W_,
            f: Y_,
            g: ov,
            G: cv,
            H: G_,
            I: K_,
            j: q_,
            L: J_,
            m: X_,
            M: Z_,
            p: fe,
            q: pe,
            Q: dv,
            s: fv,
            S: Q_,
            u: $_,
            U: ev,
            V: nv,
            w: rv,
            W: iv,
            x: null,
            X: null,
            y: av,
            Y: sv,
            Z: lv,
            '%': uv,
        },
        x = {
            a: E,
            A: D,
            b: O,
            B: k,
            c: ee,
            d: m_,
            e: m_,
            f: b_,
            g: u_,
            G: l_,
            H: g_,
            I: g_,
            j: h_,
            L: y_,
            m: p_,
            M: __,
            p: T,
            q: f_,
            Q: S_,
            s: C_,
            S: v_,
            u: a_,
            U: o_,
            V: s_,
            w: i_,
            W: c_,
            x: te,
            X: ne,
            y: u_,
            Y: l_,
            Z: d_,
            '%': x_,
        };
    ((y.x = S(n, y)),
        (y.X = S(r, y)),
        (y.c = S(t, y)),
        (b.x = S(n, b)),
        (b.X = S(r, b)),
        (b.c = S(t, b)));
    function S(e, t) {
        return function (n) {
            var r = [],
                i = -1,
                a = 0,
                o = e.length,
                s,
                c,
                l;
            for (n instanceof Date || (n = new Date(+n)); ++i < o;)
                e.charCodeAt(i) === 37 &&
                    (r.push(e.slice(a, i)),
                    (c = Zg[(s = e.charAt(++i))]) == null
                        ? (c = s === `e` ? ` ` : `0`)
                        : (s = e.charAt(++i)),
                    (l = t[s]) && (s = l(n, c)),
                    r.push(s),
                    (a = i + 1));
            return (r.push(e.slice(a, i)), r.join(``));
        };
    }
    function C(e, t) {
        return function (n) {
            var r = Yg(1900, void 0, 1),
                i = w(r, e, (n += ``), 0),
                a,
                o;
            if (i != n.length) return null;
            if (`Q` in r) return new Date(r.Q);
            if (`s` in r) return new Date(r.s * 1e3 + (`L` in r ? r.L : 0));
            if (
                (t && !(`Z` in r) && (r.Z = 0),
                `p` in r && (r.H = (r.H % 12) + r.p * 12),
                r.m === void 0 && (r.m = `q` in r ? r.q : 0),
                `V` in r)
            ) {
                if (r.V < 1 || r.V > 53) return null;
                (`w` in r || (r.w = 1),
                    `Z` in r
                        ? ((a = Jg(Yg(r.y, 0, 1))),
                          (o = a.getUTCDay()),
                          (a = o > 4 || o === 0 ? Mg.ceil(a) : Mg(a)),
                          (a = bg.offset(a, (r.V - 1) * 7)),
                          (r.y = a.getUTCFullYear()),
                          (r.m = a.getUTCMonth()),
                          (r.d = a.getUTCDate() + ((r.w + 6) % 7)))
                        : ((a = qg(Yg(r.y, 0, 1))),
                          (o = a.getDay()),
                          (a = o > 4 || o === 0 ? wg.ceil(a) : wg(a)),
                          (a = yg.offset(a, (r.V - 1) * 7)),
                          (r.y = a.getFullYear()),
                          (r.m = a.getMonth()),
                          (r.d = a.getDate() + ((r.w + 6) % 7))));
            } else
                (`W` in r || `U` in r) &&
                    (`w` in r || (r.w = `u` in r ? r.u % 7 : +(`W` in r)),
                    (o =
                        `Z` in r
                            ? Jg(Yg(r.y, 0, 1)).getUTCDay()
                            : qg(Yg(r.y, 0, 1)).getDay()),
                    (r.m = 0),
                    (r.d =
                        `W` in r
                            ? ((r.w + 6) % 7) + r.W * 7 - ((o + 5) % 7)
                            : r.w + r.U * 7 - ((o + 6) % 7)));
            return `Z` in r
                ? ((r.H += (r.Z / 100) | 0), (r.M += r.Z % 100), Jg(r))
                : qg(r);
        };
    }
    function w(e, t, n, r) {
        for (var i = 0, a = t.length, o = n.length, s, c; i < a;) {
            if (r >= o) return -1;
            if (((s = t.charCodeAt(i++)), s === 37)) {
                if (
                    ((s = t.charAt(i++)),
                    (c = x[s in Zg ? t.charAt(i++) : s]),
                    !c || (r = c(e, n, r)) < 0)
                )
                    return -1;
            } else if (s != n.charCodeAt(r++)) return -1;
        }
        return r;
    }
    function T(e, t, n) {
        var r = l.exec(t.slice(n));
        return r ? ((e.p = u.get(r[0].toLowerCase())), n + r[0].length) : -1;
    }
    function E(e, t, n) {
        var r = p.exec(t.slice(n));
        return r ? ((e.w = m.get(r[0].toLowerCase())), n + r[0].length) : -1;
    }
    function D(e, t, n) {
        var r = d.exec(t.slice(n));
        return r ? ((e.w = f.get(r[0].toLowerCase())), n + r[0].length) : -1;
    }
    function O(e, t, n) {
        var r = _.exec(t.slice(n));
        return r ? ((e.m = v.get(r[0].toLowerCase())), n + r[0].length) : -1;
    }
    function k(e, t, n) {
        var r = h.exec(t.slice(n));
        return r ? ((e.m = g.get(r[0].toLowerCase())), n + r[0].length) : -1;
    }
    function ee(e, n, r) {
        return w(e, t, n, r);
    }
    function te(e, t, r) {
        return w(e, n, t, r);
    }
    function ne(e, t, n) {
        return w(e, r, t, n);
    }
    function A(e) {
        return o[e.getDay()];
    }
    function re(e) {
        return a[e.getDay()];
    }
    function ie(e) {
        return c[e.getMonth()];
    }
    function ae(e) {
        return s[e.getMonth()];
    }
    function oe(e) {
        return i[+(e.getHours() >= 12)];
    }
    function se(e) {
        return 1 + ~~(e.getMonth() / 3);
    }
    function ce(e) {
        return o[e.getUTCDay()];
    }
    function le(e) {
        return a[e.getUTCDay()];
    }
    function ue(e) {
        return c[e.getUTCMonth()];
    }
    function de(e) {
        return s[e.getUTCMonth()];
    }
    function fe(e) {
        return i[+(e.getUTCHours() >= 12)];
    }
    function pe(e) {
        return 1 + ~~(e.getUTCMonth() / 3);
    }
    return {
        format: function (e) {
            var t = S((e += ``), y);
            return (
                (t.toString = function () {
                    return e;
                }),
                t
            );
        },
        parse: function (e) {
            var t = C((e += ``), !1);
            return (
                (t.toString = function () {
                    return e;
                }),
                t
            );
        },
        utcFormat: function (e) {
            var t = S((e += ``), b);
            return (
                (t.toString = function () {
                    return e;
                }),
                t
            );
        },
        utcParse: function (e) {
            var t = C((e += ``), !0);
            return (
                (t.toString = function () {
                    return e;
                }),
                t
            );
        },
    };
}
var Zg = { '-': ``, _: ` `, 0: `0` },
    Qg = /^\s*\d+/,
    $g = /^%/,
    e_ = /[\\^$*+?|[\]().{}]/g;
function J(e, t, n) {
    var r = e < 0 ? `-` : ``,
        i = (r ? -e : e) + ``,
        a = i.length;
    return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function t_(e) {
    return e.replace(e_, `\\$&`);
}
function n_(e) {
    return RegExp(`^(?:` + e.map(t_).join(`|`) + `)`, `i`);
}
function r_(e) {
    return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function i_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 1));
    return r ? ((e.w = +r[0]), n + r[0].length) : -1;
}
function a_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 1));
    return r ? ((e.u = +r[0]), n + r[0].length) : -1;
}
function o_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.U = +r[0]), n + r[0].length) : -1;
}
function s_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.V = +r[0]), n + r[0].length) : -1;
}
function c_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.W = +r[0]), n + r[0].length) : -1;
}
function l_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 4));
    return r ? ((e.y = +r[0]), n + r[0].length) : -1;
}
function u_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r
        ? ((e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3)), n + r[0].length)
        : -1;
}
function d_(e, t, n) {
    var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
    return r
        ? ((e.Z = r[1] ? 0 : -(r[2] + (r[3] || `00`))), n + r[0].length)
        : -1;
}
function f_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 1));
    return r ? ((e.q = r[0] * 3 - 3), n + r[0].length) : -1;
}
function p_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.m = r[0] - 1), n + r[0].length) : -1;
}
function m_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.d = +r[0]), n + r[0].length) : -1;
}
function h_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 3));
    return r ? ((e.m = 0), (e.d = +r[0]), n + r[0].length) : -1;
}
function g_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.H = +r[0]), n + r[0].length) : -1;
}
function __(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.M = +r[0]), n + r[0].length) : -1;
}
function v_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 2));
    return r ? ((e.S = +r[0]), n + r[0].length) : -1;
}
function y_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 3));
    return r ? ((e.L = +r[0]), n + r[0].length) : -1;
}
function b_(e, t, n) {
    var r = Qg.exec(t.slice(n, n + 6));
    return r ? ((e.L = Math.floor(r[0] / 1e3)), n + r[0].length) : -1;
}
function x_(e, t, n) {
    var r = $g.exec(t.slice(n, n + 1));
    return r ? n + r[0].length : -1;
}
function S_(e, t, n) {
    var r = Qg.exec(t.slice(n));
    return r ? ((e.Q = +r[0]), n + r[0].length) : -1;
}
function C_(e, t, n) {
    var r = Qg.exec(t.slice(n));
    return r ? ((e.s = +r[0]), n + r[0].length) : -1;
}
function w_(e, t) {
    return J(e.getDate(), t, 2);
}
function T_(e, t) {
    return J(e.getHours(), t, 2);
}
function E_(e, t) {
    return J(e.getHours() % 12 || 12, t, 2);
}
function D_(e, t) {
    return J(1 + yg.count(Bg(e), e), t, 3);
}
function O_(e, t) {
    return J(e.getMilliseconds(), t, 3);
}
function k_(e, t) {
    return O_(e, t) + `000`;
}
function A_(e, t) {
    return J(e.getMonth() + 1, t, 2);
}
function j_(e, t) {
    return J(e.getMinutes(), t, 2);
}
function M_(e, t) {
    return J(e.getSeconds(), t, 2);
}
function N_(e) {
    var t = e.getDay();
    return t === 0 ? 7 : t;
}
function P_(e, t) {
    return J(Cg.count(Bg(e) - 1, e), t, 2);
}
function F_(e) {
    var t = e.getDay();
    return t >= 4 || t === 0 ? Dg(e) : Dg.ceil(e);
}
function I_(e, t) {
    return ((e = F_(e)), J(Dg.count(Bg(e), e) + (Bg(e).getDay() === 4), t, 2));
}
function L_(e) {
    return e.getDay();
}
function R_(e, t) {
    return J(wg.count(Bg(e) - 1, e), t, 2);
}
function z_(e, t) {
    return J(e.getFullYear() % 100, t, 2);
}
function B_(e, t) {
    return ((e = F_(e)), J(e.getFullYear() % 100, t, 2));
}
function V_(e, t) {
    return J(e.getFullYear() % 1e4, t, 4);
}
function H_(e, t) {
    var n = e.getDay();
    return (
        (e = n >= 4 || n === 0 ? Dg(e) : Dg.ceil(e)),
        J(e.getFullYear() % 1e4, t, 4)
    );
}
function U_(e) {
    var t = e.getTimezoneOffset();
    return (
        (t > 0 ? `-` : ((t *= -1), `+`)) +
        J((t / 60) | 0, `0`, 2) +
        J(t % 60, `0`, 2)
    );
}
function W_(e, t) {
    return J(e.getUTCDate(), t, 2);
}
function G_(e, t) {
    return J(e.getUTCHours(), t, 2);
}
function K_(e, t) {
    return J(e.getUTCHours() % 12 || 12, t, 2);
}
function q_(e, t) {
    return J(1 + bg.count(Vg(e), e), t, 3);
}
function J_(e, t) {
    return J(e.getUTCMilliseconds(), t, 3);
}
function Y_(e, t) {
    return J_(e, t) + `000`;
}
function X_(e, t) {
    return J(e.getUTCMonth() + 1, t, 2);
}
function Z_(e, t) {
    return J(e.getUTCMinutes(), t, 2);
}
function Q_(e, t) {
    return J(e.getUTCSeconds(), t, 2);
}
function $_(e) {
    var t = e.getUTCDay();
    return t === 0 ? 7 : t;
}
function ev(e, t) {
    return J(jg.count(Vg(e) - 1, e), t, 2);
}
function tv(e) {
    var t = e.getUTCDay();
    return t >= 4 || t === 0 ? Fg(e) : Fg.ceil(e);
}
function nv(e, t) {
    return (
        (e = tv(e)), J(Fg.count(Vg(e), e) + (Vg(e).getUTCDay() === 4), t, 2)
    );
}
function rv(e) {
    return e.getUTCDay();
}
function iv(e, t) {
    return J(Mg.count(Vg(e) - 1, e), t, 2);
}
function av(e, t) {
    return J(e.getUTCFullYear() % 100, t, 2);
}
function ov(e, t) {
    return ((e = tv(e)), J(e.getUTCFullYear() % 100, t, 2));
}
function sv(e, t) {
    return J(e.getUTCFullYear() % 1e4, t, 4);
}
function cv(e, t) {
    var n = e.getUTCDay();
    return (
        (e = n >= 4 || n === 0 ? Fg(e) : Fg.ceil(e)),
        J(e.getUTCFullYear() % 1e4, t, 4)
    );
}
function lv() {
    return `+0000`;
}
function uv() {
    return `%`;
}
function dv(e) {
    return +e;
}
function fv(e) {
    return Math.floor(e / 1e3);
}
var pv, mv, hv, gv;
_v({
    dateTime: `%x, %X`,
    date: `%-m/%-d/%Y`,
    time: `%-I:%M:%S %p`,
    periods: [`AM`, `PM`],
    days: [
        `Sunday`,
        `Monday`,
        `Tuesday`,
        `Wednesday`,
        `Thursday`,
        `Friday`,
        `Saturday`,
    ],
    shortDays: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
    months: [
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
    shortMonths: [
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
});
function _v(e) {
    return (
        (pv = Xg(e)),
        (mv = pv.format),
        pv.parse,
        (hv = pv.utcFormat),
        (gv = pv.utcParse),
        pv
    );
}
var vv = `%Y-%m-%dT%H:%M:%S.%LZ`;
(Date.prototype.toISOString || hv(vv),
    +new Date(`2000-01-01T00:00:00.000Z`) || gv(vv));
function yv(e, t) {
    switch (arguments.length) {
        case 0:
            break;
        case 1:
            this.range(e);
            break;
        default:
            this.range(t).domain(e);
    }
    return this;
}
function bv(e, t) {
    switch (arguments.length) {
        case 0:
            break;
        case 1:
            typeof e == `function` ? this.interpolator(e) : this.range(e);
            break;
        default:
            (this.domain(e),
                typeof t == `function` ? this.interpolator(t) : this.range(t));
    }
    return this;
}
var xv = Symbol(`implicit`);
function Sv() {
    var e = new wp(),
        t = [],
        n = [],
        r = xv;
    function i(i) {
        let a = e.get(i);
        if (a === void 0) {
            if (r !== xv) return r;
            e.set(i, (a = t.push(i) - 1));
        }
        return n[a % n.length];
    }
    return (
        (i.domain = function (n) {
            if (!arguments.length) return t.slice();
            ((t = []), (e = new wp()));
            for (let r of n) e.has(r) || e.set(r, t.push(r) - 1);
            return i;
        }),
        (i.range = function (e) {
            return arguments.length ? ((n = Array.from(e)), i) : n.slice();
        }),
        (i.unknown = function (e) {
            return arguments.length ? ((r = e), i) : r;
        }),
        (i.copy = function () {
            return Sv(t, n).unknown(r);
        }),
        yv.apply(i, arguments),
        i
    );
}
function Cv() {
    var e = Sv().unknown(void 0),
        t = e.domain,
        n = e.range,
        r = 0,
        i = 1,
        a,
        o,
        s = !1,
        c = 0,
        l = 0,
        u = 0.5;
    delete e.unknown;
    function d() {
        var e = t().length,
            d = i < r,
            f = d ? i : r,
            p = d ? r : i;
        ((a = (p - f) / Math.max(1, e - c + l * 2)),
            s && (a = Math.floor(a)),
            (f += (p - f - a * (e - c)) * u),
            (o = a * (1 - c)),
            s && ((f = Math.round(f)), (o = Math.round(o))));
        var m = Wp(e).map(function (e) {
            return f + a * e;
        });
        return n(d ? m.reverse() : m);
    }
    return (
        (e.domain = function (e) {
            return arguments.length ? (t(e), d()) : t();
        }),
        (e.range = function (e) {
            return arguments.length
                ? (([r, i] = e), (r = +r), (i = +i), d())
                : [r, i];
        }),
        (e.rangeRound = function (e) {
            return (([r, i] = e), (r = +r), (i = +i), (s = !0), d());
        }),
        (e.bandwidth = function () {
            return o;
        }),
        (e.step = function () {
            return a;
        }),
        (e.round = function (e) {
            return arguments.length ? ((s = !!e), d()) : s;
        }),
        (e.padding = function (e) {
            return arguments.length ? ((c = Math.min(1, (l = +e))), d()) : c;
        }),
        (e.paddingInner = function (e) {
            return arguments.length ? ((c = Math.min(1, e)), d()) : c;
        }),
        (e.paddingOuter = function (e) {
            return arguments.length ? ((l = +e), d()) : l;
        }),
        (e.align = function (e) {
            return arguments.length
                ? ((u = Math.max(0, Math.min(1, e))), d())
                : u;
        }),
        (e.copy = function () {
            return Cv(t(), [r, i])
                .round(s)
                .paddingInner(c)
                .paddingOuter(l)
                .align(u);
        }),
        yv.apply(d(), arguments)
    );
}
function wv(e) {
    var t = e.copy;
    return (
        (e.padding = e.paddingOuter),
        delete e.paddingInner,
        delete e.paddingOuter,
        (e.copy = function () {
            return wv(t());
        }),
        e
    );
}
function Tv() {
    return wv(Cv.apply(null, arguments).paddingInner(1));
}
function Ev(e) {
    return function () {
        return e;
    };
}
function Dv(e) {
    return +e;
}
var Ov = [0, 1];
function kv(e) {
    return e;
}
function Av(e, t) {
    return (t -= e = +e)
        ? function (n) {
              return (n - e) / t;
          }
        : Ev(isNaN(t) ? NaN : 0.5);
}
function jv(e, t) {
    var n;
    return (
        e > t && ((n = e), (e = t), (t = n)),
        function (n) {
            return Math.max(e, Math.min(t, n));
        }
    );
}
function Mv(e, t, n) {
    var r = e[0],
        i = e[1],
        a = t[0],
        o = t[1];
    return (
        i < r
            ? ((r = Av(i, r)), (a = n(o, a)))
            : ((r = Av(r, i)), (a = n(a, o))),
        function (e) {
            return a(r(e));
        }
    );
}
function Nv(e, t, n) {
    var r = Math.min(e.length, t.length) - 1,
        i = Array(r),
        a = Array(r),
        o = -1;
    for (
        e[r] < e[0] && ((e = e.slice().reverse()), (t = t.slice().reverse()));
        ++o < r;
    )
        ((i[o] = Av(e[o], e[o + 1])), (a[o] = n(t[o], t[o + 1])));
    return function (t) {
        var n = Cp(e, t, 1, r) - 1;
        return a[n](i[n](t));
    };
}
function Pv(e, t) {
    return t
        .domain(e.domain())
        .range(e.range())
        .interpolate(e.interpolate())
        .clamp(e.clamp())
        .unknown(e.unknown());
}
function Fv() {
    var e = Ov,
        t = Ov,
        n = Eh,
        r,
        i,
        a,
        o = kv,
        s,
        c,
        l;
    function u() {
        var n = Math.min(e.length, t.length);
        return (
            o !== kv && (o = jv(e[0], e[n - 1])),
            (s = n > 2 ? Nv : Mv),
            (c = l = null),
            d
        );
    }
    function d(i) {
        return i == null || isNaN((i = +i))
            ? a
            : (c ||= s(e.map(r), t, n))(r(o(i)));
    }
    return (
        (d.invert = function (n) {
            return o(i((l ||= s(t, e.map(r), yh))(n)));
        }),
        (d.domain = function (t) {
            return arguments.length
                ? ((e = Array.from(t, Dv)), u())
                : e.slice();
        }),
        (d.range = function (e) {
            return arguments.length ? ((t = Array.from(e)), u()) : t.slice();
        }),
        (d.rangeRound = function (e) {
            return ((t = Array.from(e)), (n = Dh), u());
        }),
        (d.clamp = function (e) {
            return arguments.length ? ((o = e ? !0 : kv), u()) : o !== kv;
        }),
        (d.interpolate = function (e) {
            return arguments.length ? ((n = e), u()) : n;
        }),
        (d.unknown = function (e) {
            return arguments.length ? ((a = e), d) : a;
        }),
        function (e, t) {
            return ((r = e), (i = t), u());
        }
    );
}
function Iv() {
    return Fv()(kv, kv);
}
function Lv(e, t, n, r) {
    var i = Lp(e, t, n),
        a;
    switch (((r = Bh(r ?? `,f`)), r.type)) {
        case `s`:
            var o = Math.max(Math.abs(e), Math.abs(t));
            return (
                r.precision == null &&
                    !isNaN((a = ng(i, o))) &&
                    (r.precision = a),
                $h(r, o)
            );
        case ``:
        case `e`:
        case `g`:
        case `p`:
        case `r`:
            r.precision == null &&
                !isNaN((a = rg(i, Math.max(Math.abs(e), Math.abs(t))))) &&
                (r.precision = a - (r.type === `e`));
            break;
        case `f`:
        case `%`:
            r.precision == null &&
                !isNaN((a = tg(i))) &&
                (r.precision = a - (r.type === `%`) * 2);
    }
    return Qh(r);
}
function Rv(e) {
    var t = e.domain;
    return (
        (e.ticks = function (e) {
            var n = t();
            return Fp(n[0], n[n.length - 1], e ?? 10);
        }),
        (e.tickFormat = function (e, n) {
            var r = t();
            return Lv(r[0], r[r.length - 1], e ?? 10, n);
        }),
        (e.nice = function (n) {
            n ??= 10;
            var r = t(),
                i = 0,
                a = r.length - 1,
                o = r[i],
                s = r[a],
                c,
                l,
                u = 10;
            for (
                s < o && ((l = o), (o = s), (s = l), (l = i), (i = a), (a = l));
                u-- > 0;
            ) {
                if (((l = Ip(o, s, n)), l === c))
                    return ((r[i] = o), (r[a] = s), t(r));
                if (l > 0)
                    ((o = Math.floor(o / l) * l), (s = Math.ceil(s / l) * l));
                else if (l < 0)
                    ((o = Math.ceil(o * l) / l), (s = Math.floor(s * l) / l));
                else break;
                c = l;
            }
            return e;
        }),
        e
    );
}
function zv() {
    var e = Iv();
    return (
        (e.copy = function () {
            return Pv(e, zv());
        }),
        yv.apply(e, arguments),
        Rv(e)
    );
}
function Bv(e) {
    var t;
    function n(e) {
        return e == null || isNaN((e = +e)) ? t : e;
    }
    return (
        (n.invert = n),
        (n.domain = n.range =
            function (t) {
                return arguments.length
                    ? ((e = Array.from(t, Dv)), n)
                    : e.slice();
            }),
        (n.unknown = function (e) {
            return arguments.length ? ((t = e), n) : t;
        }),
        (n.copy = function () {
            return Bv(e).unknown(t);
        }),
        (e = arguments.length ? Array.from(e, Dv) : [0, 1]),
        Rv(n)
    );
}
function Vv(e, t) {
    e = e.slice();
    var n = 0,
        r = e.length - 1,
        i = e[n],
        a = e[r],
        o;
    return (
        a < i && ((o = n), (n = r), (r = o), (o = i), (i = a), (a = o)),
        (e[n] = t.floor(i)),
        (e[r] = t.ceil(a)),
        e
    );
}
function Hv(e) {
    return Math.log(e);
}
function Uv(e) {
    return Math.exp(e);
}
function Wv(e) {
    return -Math.log(-e);
}
function Gv(e) {
    return -Math.exp(-e);
}
function Kv(e) {
    return isFinite(e) ? +(`1e` + e) : e < 0 ? 0 : e;
}
function qv(e) {
    return e === 10 ? Kv : e === Math.E ? Math.exp : (t) => e ** +t;
}
function Jv(e) {
    return e === Math.E
        ? Math.log
        : (e === 10 && Math.log10) ||
              (e === 2 && Math.log2) ||
              ((e = Math.log(e)), (t) => Math.log(t) / e);
}
function Yv(e) {
    return (t, n) => -e(-t, n);
}
function Xv(e) {
    let t = e(Hv, Uv),
        n = t.domain,
        r = 10,
        i,
        a;
    function o() {
        return (
            (i = Jv(r)),
            (a = qv(r)),
            n()[0] < 0 ? ((i = Yv(i)), (a = Yv(a)), e(Wv, Gv)) : e(Hv, Uv),
            t
        );
    }
    return (
        (t.base = function (e) {
            return arguments.length ? ((r = +e), o()) : r;
        }),
        (t.domain = function (e) {
            return arguments.length ? (n(e), o()) : n();
        }),
        (t.ticks = (e) => {
            let t = n(),
                o = t[0],
                s = t[t.length - 1],
                c = s < o;
            c && ([o, s] = [s, o]);
            let l = i(o),
                u = i(s),
                d,
                f,
                p = e == null ? 10 : +e,
                m = [];
            if (!(r % 1) && u - l < p) {
                if (((l = Math.floor(l)), (u = Math.ceil(u)), o > 0)) {
                    for (; l <= u; ++l)
                        for (d = 1; d < r; ++d)
                            if (
                                ((f = l < 0 ? d / a(-l) : d * a(l)), !(f < o))
                            ) {
                                if (f > s) break;
                                m.push(f);
                            }
                } else
                    for (; l <= u; ++l)
                        for (d = r - 1; d >= 1; --d)
                            if (
                                ((f = l > 0 ? d / a(-l) : d * a(l)), !(f < o))
                            ) {
                                if (f > s) break;
                                m.push(f);
                            }
                m.length * 2 < p && (m = Fp(o, s, p));
            } else m = Fp(l, u, Math.min(u - l, p)).map(a);
            return c ? m.reverse() : m;
        }),
        (t.tickFormat = (e, n) => {
            if (
                ((e ??= 10),
                (n ??= r === 10 ? `s` : `,`),
                typeof n != `function` &&
                    (!(r % 1) && (n = Bh(n)).precision == null && (n.trim = !0),
                    (n = Qh(n))),
                e === 1 / 0)
            )
                return n;
            let o = Math.max(1, (r * e) / t.ticks().length);
            return (e) => {
                let t = e / a(Math.round(i(e)));
                return (t * r < r - 0.5 && (t *= r), t <= o ? n(e) : ``);
            };
        }),
        (t.nice = () =>
            n(
                Vv(n(), {
                    floor: (e) => a(Math.floor(i(e))),
                    ceil: (e) => a(Math.ceil(i(e))),
                }),
            )),
        t
    );
}
function Zv() {
    let e = Xv(Fv()).domain([1, 10]);
    return (
        (e.copy = () => Pv(e, Zv()).base(e.base())), yv.apply(e, arguments), e
    );
}
function Qv(e) {
    return function (t) {
        return Math.sign(t) * Math.log1p(Math.abs(t / e));
    };
}
function $v(e) {
    return function (t) {
        return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
    };
}
function ey(e) {
    var t = 1,
        n = e(Qv(t), $v(t));
    return (
        (n.constant = function (n) {
            return arguments.length ? e(Qv((t = +n)), $v(t)) : t;
        }),
        Rv(n)
    );
}
function ty() {
    var e = ey(Fv());
    return (
        (e.copy = function () {
            return Pv(e, ty()).constant(e.constant());
        }),
        yv.apply(e, arguments)
    );
}
function ny(e) {
    return function (t) {
        return t < 0 ? -((-t) ** +e) : t ** +e;
    };
}
function ry(e) {
    return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function iy(e) {
    return e < 0 ? -e * e : e * e;
}
function ay(e) {
    var t = e(kv, kv),
        n = 1;
    function r() {
        return n === 1
            ? e(kv, kv)
            : n === 0.5
              ? e(ry, iy)
              : e(ny(n), ny(1 / n));
    }
    return (
        (t.exponent = function (e) {
            return arguments.length ? ((n = +e), r()) : n;
        }),
        Rv(t)
    );
}
function oy() {
    var e = ay(Fv());
    return (
        (e.copy = function () {
            return Pv(e, oy()).exponent(e.exponent());
        }),
        yv.apply(e, arguments),
        e
    );
}
function sy() {
    return oy.apply(null, arguments).exponent(0.5);
}
function cy(e) {
    return Math.sign(e) * e * e;
}
function ly(e) {
    return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function uy() {
    var e = Iv(),
        t = [0, 1],
        n = !1,
        r;
    function i(t) {
        var i = ly(e(t));
        return isNaN(i) ? r : n ? Math.round(i) : i;
    }
    return (
        (i.invert = function (t) {
            return e.invert(cy(t));
        }),
        (i.domain = function (t) {
            return arguments.length ? (e.domain(t), i) : e.domain();
        }),
        (i.range = function (n) {
            return arguments.length
                ? (e.range((t = Array.from(n, Dv)).map(cy)), i)
                : t.slice();
        }),
        (i.rangeRound = function (e) {
            return i.range(e).round(!0);
        }),
        (i.round = function (e) {
            return arguments.length ? ((n = !!e), i) : n;
        }),
        (i.clamp = function (t) {
            return arguments.length ? (e.clamp(t), i) : e.clamp();
        }),
        (i.unknown = function (e) {
            return arguments.length ? ((r = e), i) : r;
        }),
        (i.copy = function () {
            return uy(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
        }),
        yv.apply(i, arguments),
        Rv(i)
    );
}
function dy() {
    var e = [],
        t = [],
        n = [],
        r;
    function i() {
        var r = 0,
            i = Math.max(1, t.length);
        for (n = Array(i - 1); ++r < i;) n[r - 1] = Up(e, r / i);
        return a;
    }
    function a(e) {
        return e == null || isNaN((e = +e)) ? r : t[Cp(n, e)];
    }
    return (
        (a.invertExtent = function (r) {
            var i = t.indexOf(r);
            return i < 0
                ? [NaN, NaN]
                : [
                      i > 0 ? n[i - 1] : e[0],
                      i < n.length ? n[i] : e[e.length - 1],
                  ];
        }),
        (a.domain = function (t) {
            if (!arguments.length) return e.slice();
            e = [];
            for (let n of t) n != null && !isNaN((n = +n)) && e.push(n);
            return (e.sort(gp), i());
        }),
        (a.range = function (e) {
            return arguments.length ? ((t = Array.from(e)), i()) : t.slice();
        }),
        (a.unknown = function (e) {
            return arguments.length ? ((r = e), a) : r;
        }),
        (a.quantiles = function () {
            return n.slice();
        }),
        (a.copy = function () {
            return dy().domain(e).range(t).unknown(r);
        }),
        yv.apply(a, arguments)
    );
}
function fy() {
    var e = 0,
        t = 1,
        n = 1,
        r = [0.5],
        i = [0, 1],
        a;
    function o(e) {
        return e != null && e <= e ? i[Cp(r, e, 0, n)] : a;
    }
    function s() {
        var i = -1;
        for (r = Array(n); ++i < n;)
            r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
        return o;
    }
    return (
        (o.domain = function (n) {
            return arguments.length
                ? (([e, t] = n), (e = +e), (t = +t), s())
                : [e, t];
        }),
        (o.range = function (e) {
            return arguments.length
                ? ((n = (i = Array.from(e)).length - 1), s())
                : i.slice();
        }),
        (o.invertExtent = function (a) {
            var o = i.indexOf(a);
            return o < 0
                ? [NaN, NaN]
                : o < 1
                  ? [e, r[0]]
                  : o >= n
                    ? [r[n - 1], t]
                    : [r[o - 1], r[o]];
        }),
        (o.unknown = function (e) {
            return (arguments.length && (a = e), o);
        }),
        (o.thresholds = function () {
            return r.slice();
        }),
        (o.copy = function () {
            return fy().domain([e, t]).range(i).unknown(a);
        }),
        yv.apply(Rv(o), arguments)
    );
}
function py() {
    var e = [0.5],
        t = [0, 1],
        n,
        r = 1;
    function i(i) {
        return i != null && i <= i ? t[Cp(e, i, 0, r)] : n;
    }
    return (
        (i.domain = function (n) {
            return arguments.length
                ? ((e = Array.from(n)),
                  (r = Math.min(e.length, t.length - 1)),
                  i)
                : e.slice();
        }),
        (i.range = function (n) {
            return arguments.length
                ? ((t = Array.from(n)),
                  (r = Math.min(e.length, t.length - 1)),
                  i)
                : t.slice();
        }),
        (i.invertExtent = function (n) {
            var r = t.indexOf(n);
            return [e[r - 1], e[r]];
        }),
        (i.unknown = function (e) {
            return arguments.length ? ((n = e), i) : n;
        }),
        (i.copy = function () {
            return py().domain(e).range(t).unknown(n);
        }),
        yv.apply(i, arguments)
    );
}
function my(e) {
    return new Date(e);
}
function hy(e) {
    return e instanceof Date ? +e : Math.round(e);
}
function gy(e, t, n, r, i, a, o, s, c, l) {
    var u = Iv(),
        d = u.invert,
        f = u.domain,
        p = l(`.%L`),
        m = l(`:%S`),
        h = l(`%I:%M`),
        g = l(`%I %p`),
        _ = l(`%a %d`),
        v = l(`%b %d`),
        y = l(`%B`),
        b = l(`%Y`);
    function x(e) {
        return (
            c(e) < e
                ? p
                : s(e) < e
                  ? m
                  : o(e) < e
                    ? h
                    : a(e) < e
                      ? g
                      : r(e) < e
                        ? i(e) < e
                            ? _
                            : v
                        : n(e) < e
                          ? y
                          : b
        )(e);
    }
    return (
        (u.invert = function (e) {
            return new Date(Math.round(d(e)));
        }),
        (u.domain = function (e) {
            return arguments.length ? f(Array.from(e, hy)) : f().map(my);
        }),
        (u.ticks = function (t) {
            var n = f();
            return e(n[0], n[n.length - 1], t ?? 10);
        }),
        (u.tickFormat = function (e, t) {
            return t == null ? x : l(t);
        }),
        (u.nice = function (e) {
            var n = f();
            return (
                (e && typeof e.range == `function`) ||
                    (e = t(n[0], n[n.length - 1], e ?? 10)),
                e ? f(Vv(n, e)) : u
            );
        }),
        (u.copy = function () {
            return Pv(u, gy(e, t, n, r, i, a, o, s, c, l));
        }),
        u
    );
}
function _y() {
    return yv.apply(
        gy(Gg, Kg, Bg, Rg, Cg, yg, _g, hg, mg, mv).domain([
            new Date(2e3, 0, 1),
            new Date(2e3, 0, 2),
        ]),
        arguments,
    );
}
function vy() {
    return yv.apply(
        gy(Ug, Wg, Vg, zg, jg, bg, vg, gg, mg, hv).domain([
            Date.UTC(2e3, 0, 1),
            Date.UTC(2e3, 0, 2),
        ]),
        arguments,
    );
}
function yy() {
    var e = 0,
        t = 1,
        n,
        r,
        i,
        a,
        o = kv,
        s = !1,
        c;
    function l(e) {
        return e == null || isNaN((e = +e))
            ? c
            : o(
                  i === 0
                      ? 0.5
                      : ((e = (a(e) - n) * i),
                        s ? Math.max(0, Math.min(1, e)) : e),
              );
    }
    ((l.domain = function (o) {
        return arguments.length
            ? (([e, t] = o),
              (n = a((e = +e))),
              (r = a((t = +t))),
              (i = n === r ? 0 : 1 / (r - n)),
              l)
            : [e, t];
    }),
        (l.clamp = function (e) {
            return arguments.length ? ((s = !!e), l) : s;
        }),
        (l.interpolator = function (e) {
            return arguments.length ? ((o = e), l) : o;
        }));
    function u(e) {
        return function (t) {
            var n, r;
            return arguments.length
                ? (([n, r] = t), (o = e(n, r)), l)
                : [o(0), o(1)];
        };
    }
    return (
        (l.range = u(Eh)),
        (l.rangeRound = u(Dh)),
        (l.unknown = function (e) {
            return arguments.length ? ((c = e), l) : c;
        }),
        function (o) {
            return (
                (a = o),
                (n = o(e)),
                (r = o(t)),
                (i = n === r ? 0 : 1 / (r - n)),
                l
            );
        }
    );
}
function by(e, t) {
    return t
        .domain(e.domain())
        .interpolator(e.interpolator())
        .clamp(e.clamp())
        .unknown(e.unknown());
}
function xy() {
    var e = Rv(yy()(kv));
    return (
        (e.copy = function () {
            return by(e, xy());
        }),
        bv.apply(e, arguments)
    );
}
function Sy() {
    var e = Xv(yy()).domain([1, 10]);
    return (
        (e.copy = function () {
            return by(e, Sy()).base(e.base());
        }),
        bv.apply(e, arguments)
    );
}
function Cy() {
    var e = ey(yy());
    return (
        (e.copy = function () {
            return by(e, Cy()).constant(e.constant());
        }),
        bv.apply(e, arguments)
    );
}
function wy() {
    var e = ay(yy());
    return (
        (e.copy = function () {
            return by(e, wy()).exponent(e.exponent());
        }),
        bv.apply(e, arguments)
    );
}
function Ty() {
    return wy.apply(null, arguments).exponent(0.5);
}
function Ey() {
    var e = [],
        t = kv;
    function n(n) {
        if (n != null && !isNaN((n = +n)))
            return t((Cp(e, n, 1) - 1) / (e.length - 1));
    }
    return (
        (n.domain = function (t) {
            if (!arguments.length) return e.slice();
            e = [];
            for (let n of t) n != null && !isNaN((n = +n)) && e.push(n);
            return (e.sort(gp), n);
        }),
        (n.interpolator = function (e) {
            return arguments.length ? ((t = e), n) : t;
        }),
        (n.range = function () {
            return e.map((n, r) => t(r / (e.length - 1)));
        }),
        (n.quantiles = function (t) {
            return Array.from({ length: t + 1 }, (n, r) => Hp(e, r / t));
        }),
        (n.copy = function () {
            return Ey(t).domain(e);
        }),
        bv.apply(n, arguments)
    );
}
function Dy() {
    var e = 0,
        t = 0.5,
        n = 1,
        r = 1,
        i,
        a,
        o,
        s,
        c,
        l = kv,
        u,
        d = !1,
        f;
    function p(e) {
        return e == null || isNaN((e = +e))
            ? f
            : ((e = 0.5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c)),
              l(d ? Math.max(0, Math.min(1, e)) : e));
    }
    ((p.domain = function (l) {
        return arguments.length
            ? (([e, t, n] = l),
              (i = u((e = +e))),
              (a = u((t = +t))),
              (o = u((n = +n))),
              (s = i === a ? 0 : 0.5 / (a - i)),
              (c = a === o ? 0 : 0.5 / (o - a)),
              (r = a < i ? -1 : 1),
              p)
            : [e, t, n];
    }),
        (p.clamp = function (e) {
            return arguments.length ? ((d = !!e), p) : d;
        }),
        (p.interpolator = function (e) {
            return arguments.length ? ((l = e), p) : l;
        }));
    function m(e) {
        return function (t) {
            var n, r, i;
            return arguments.length
                ? (([n, r, i] = t), (l = Nh(e, [n, r, i])), p)
                : [l(0), l(0.5), l(1)];
        };
    }
    return (
        (p.range = m(Eh)),
        (p.rangeRound = m(Dh)),
        (p.unknown = function (e) {
            return arguments.length ? ((f = e), p) : f;
        }),
        function (l) {
            return (
                (u = l),
                (i = l(e)),
                (a = l(t)),
                (o = l(n)),
                (s = i === a ? 0 : 0.5 / (a - i)),
                (c = a === o ? 0 : 0.5 / (o - a)),
                (r = a < i ? -1 : 1),
                p
            );
        }
    );
}
function Oy() {
    var e = Rv(Dy()(kv));
    return (
        (e.copy = function () {
            return by(e, Oy());
        }),
        bv.apply(e, arguments)
    );
}
function ky() {
    var e = Xv(Dy()).domain([0.1, 1, 10]);
    return (
        (e.copy = function () {
            return by(e, ky()).base(e.base());
        }),
        bv.apply(e, arguments)
    );
}
function Ay() {
    var e = ey(Dy());
    return (
        (e.copy = function () {
            return by(e, Ay()).constant(e.constant());
        }),
        bv.apply(e, arguments)
    );
}
function jy() {
    var e = ay(Dy());
    return (
        (e.copy = function () {
            return by(e, jy()).exponent(e.exponent());
        }),
        bv.apply(e, arguments)
    );
}
function My() {
    return jy.apply(null, arguments).exponent(0.5);
}
var Ny = e({
    scaleBand: () => Cv,
    scaleDiverging: () => Oy,
    scaleDivergingLog: () => ky,
    scaleDivergingPow: () => jy,
    scaleDivergingSqrt: () => My,
    scaleDivergingSymlog: () => Ay,
    scaleIdentity: () => Bv,
    scaleImplicit: () => xv,
    scaleLinear: () => zv,
    scaleLog: () => Zv,
    scaleOrdinal: () => Sv,
    scalePoint: () => Tv,
    scalePow: () => oy,
    scaleQuantile: () => dy,
    scaleQuantize: () => fy,
    scaleRadial: () => uy,
    scaleSequential: () => xy,
    scaleSequentialLog: () => Sy,
    scaleSequentialPow: () => wy,
    scaleSequentialQuantile: () => Ey,
    scaleSequentialSqrt: () => Ty,
    scaleSequentialSymlog: () => Cy,
    scaleSqrt: () => sy,
    scaleSymlog: () => ty,
    scaleThreshold: () => py,
    scaleTime: () => _y,
    scaleUtc: () => vy,
    tickFormat: () => Lv,
});
function Py(e) {
    if (e in Ny) return Ny[e]();
    var t = `scale${Rn(e)}`;
    if (t in Ny) return Ny[t]();
}
function Fy(e, t, n) {
    if (typeof e == `function`) return e.copy().domain(t).range(n);
    if (e != null) {
        var r = Py(e);
        if (r != null) return (r.domain(t).range(n), r);
    }
}
function Iy(e, t, n, r) {
    if (n != null && r != null)
        return typeof e.scale == `function` ? Fy(e.scale, n, r) : Fy(t, n, r);
}
function Ly(e) {
    return `scale${Rn(e)}`;
}
function Ry(e) {
    return Ly(e) in Ny;
}
var zy = (e, t, n) => {
    if (e != null) {
        var { scale: r, type: i } = e;
        if (r === `auto`)
            return i === `category` &&
                n &&
                (n.indexOf(`LineChart`) >= 0 ||
                    n.indexOf(`AreaChart`) >= 0 ||
                    (n.indexOf(`ComposedChart`) >= 0 && !t))
                ? `point`
                : i === `category`
                  ? `band`
                  : `linear`;
        if (typeof r == `string`) return Ry(r) ? r : `point`;
    }
};
function By(e, t) {
    for (var n = 0, r = e.length, i = e[0] < e[e.length - 1]; n < r;) {
        var a = Math.floor((n + r) / 2);
        (i ? e[a] < t : e[a] > t) ? (n = a + 1) : (r = a);
    }
    return n;
}
function Vy(e, t) {
    if (e) {
        var n = t ?? e.domain(),
            r = n.map((t) => e(t) ?? 0),
            i = e.range();
        if (!(n.length === 0 || i.length < 2))
            return (e) => {
                var t = By(r, e);
                if (t <= 0) return n[0];
                if (t >= n.length) return n[n.length - 1];
                var i = r[t - 1] ?? 0,
                    a = r[t] ?? 0;
                return Math.abs(e - i) <= Math.abs(e - a) ? n[t - 1] : n[t];
            };
    }
}
function Hy(e) {
    if (e != null)
        return `invert` in e && typeof e.invert == `function`
            ? e.invert.bind(e)
            : Vy(e, void 0);
}
function Uy(e, t) {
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
function Wy(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Uy(Object(n), !0).forEach(function (t) {
                  Gy(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Uy(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Gy(e, t, n) {
    return (
        (t = Ky(t)) in e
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
function Ky(e) {
    var t = qy(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function qy(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Jy = [0, `auto`],
    Y = {
        allowDataOverflow: !1,
        allowDecimals: !0,
        allowDuplicatedCategory: !0,
        angle: 0,
        dataKey: void 0,
        domain: void 0,
        height: 30,
        hide: !0,
        id: 0,
        includeHidden: !1,
        interval: `preserveEnd`,
        minTickGap: 5,
        mirror: !1,
        name: void 0,
        orientation: `bottom`,
        padding: { left: 0, right: 0 },
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickCount: 5,
        tickFormatter: void 0,
        ticks: void 0,
        type: `category`,
        unit: void 0,
        niceTicks: `auto`,
    },
    Yy = (e, t) => e.cartesianAxis.xAxis[t],
    Xy = (e, t) => Yy(e, t) ?? Y,
    X = {
        allowDataOverflow: !1,
        allowDecimals: !0,
        allowDuplicatedCategory: !0,
        angle: 0,
        dataKey: void 0,
        domain: Jy,
        hide: !0,
        id: 0,
        includeHidden: !1,
        interval: `preserveEnd`,
        minTickGap: 5,
        mirror: !1,
        name: void 0,
        orientation: `left`,
        padding: { top: 0, bottom: 0 },
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickCount: 5,
        tickFormatter: void 0,
        ticks: void 0,
        type: `number`,
        unit: void 0,
        niceTicks: `auto`,
        width: 60,
    },
    Zy = (e, t) => e.cartesianAxis.yAxis[t],
    Qy = (e, t) => Zy(e, t) ?? X,
    $y = {
        domain: [0, `auto`],
        includeHidden: !1,
        reversed: !1,
        allowDataOverflow: !1,
        allowDuplicatedCategory: !1,
        dataKey: void 0,
        id: 0,
        name: ``,
        range: [64, 64],
        scale: `auto`,
        type: `number`,
        unit: ``,
    },
    eb = (e, t) => e.cartesianAxis.zAxis[t] ?? $y,
    tb = (e, t, n) => {
        switch (t) {
            case `xAxis`:
                return Xy(e, n);
            case `yAxis`:
                return Qy(e, n);
            case `zAxis`:
                return eb(e, n);
            case `angleAxis`:
                return Xf(e, n);
            case `radiusAxis`:
                return Zf(e, n);
            default:
                throw Error(`Unexpected axis type: ${t}`);
        }
    },
    nb = (e, t, n) => {
        switch (t) {
            case `xAxis`:
                return Xy(e, n);
            case `yAxis`:
                return Qy(e, n);
            default:
                throw Error(`Unexpected axis type: ${t}`);
        }
    },
    rb = (e, t, n) => {
        switch (t) {
            case `xAxis`:
                return Xy(e, n);
            case `yAxis`:
                return Qy(e, n);
            case `angleAxis`:
                return Xf(e, n);
            case `radiusAxis`:
                return Zf(e, n);
            default:
                throw Error(`Unexpected axis type: ${t}`);
        }
    },
    ib = (e) =>
        e.graphicalItems.cartesianItems.some((e) => e.type === `bar`) ||
        e.graphicalItems.polarItems.some((e) => e.type === `radialBar`);
function ab(e, t) {
    return (n) => {
        switch (e) {
            case `xAxis`:
                return `xAxisId` in n && n.xAxisId === t;
            case `yAxis`:
                return `yAxisId` in n && n.yAxisId === t;
            case `zAxis`:
                return `zAxisId` in n && n.zAxisId === t;
            case `angleAxis`:
                return `angleAxisId` in n && n.angleAxisId === t;
            case `radiusAxis`:
                return `radiusAxisId` in n && n.radiusAxisId === t;
            default:
                return !1;
        }
    };
}
var ob = (e) => e.graphicalItems.cartesianItems,
    sb = R([K, ap], ab),
    cb = (e, t, n) =>
        e.filter(n).filter((e) => t?.includeHidden === !0 || !e.hide),
    lb = R([ob, tb, sb], cb, { memoizeOptions: { resultEqualityCheck: up } }),
    ub = R([lb], (e) =>
        e.filter((e) => e.type === `area` || e.type === `bar`).filter(cp),
    ),
    db = (e) => e.filter((e) => !(`stackId` in e) || e.stackId === void 0),
    fb = R([lb], db),
    pb = (e) =>
        e
            .map((e) => e.data)
            .filter(Boolean)
            .flat(1),
    mb = R([lb], pb, { memoizeOptions: { resultEqualityCheck: up } }),
    hb = (e, t) => {
        var { chartData: n = [], dataStartIndex: r, dataEndIndex: i } = t;
        return e.length > 0 ? e : n.slice(r, i + 1);
    },
    gb = R([mb, ff], hb),
    _b = (e, t, n) =>
        t?.dataKey == null
            ? n.length > 0
                ? n
                      .map((e) => e.dataKey)
                      .flatMap((t) => e.map((e) => ({ value: Po(e, t) })))
                : e.map((e) => ({ value: e }))
            : e.map((e) => ({ value: Po(e, t.dataKey) })),
    vb = R([gb, tb, lb], _b);
function yb(e) {
    if (jn(e) || e instanceof Date) {
        var t = Number(e);
        if (B(t)) return t;
    }
}
function bb(e) {
    if (Array.isArray(e)) {
        var t = [yb(e[0]), yb(e[1])];
        return mf(t) ? t : void 0;
    }
    var n = yb(e);
    if (n != null) return [n, n];
}
function xb(e) {
    return e.map(yb).filter(zn);
}
function Sb(e, t) {
    var n = yb(e),
        r = yb(t);
    return n == null && r == null ? 0 : n == null ? -1 : r == null ? 1 : n - r;
}
var Cb = R([vb], (e) => e?.map((e) => e.value).sort(Sb));
function wb(e, t) {
    switch (e) {
        case `xAxis`:
            return t.direction === `x`;
        case `yAxis`:
            return t.direction === `y`;
        default:
            return !1;
    }
}
function Tb(e, t, n) {
    return !n || typeof t != `number` || kn(t) || !n.length
        ? []
        : xb(
              n.flatMap((n) => {
                  var r = Po(e, n.dataKey),
                      i,
                      a;
                  if (
                      (Array.isArray(r) ? ([i, a] = r) : (i = a = r),
                      B(i) && B(a))
                  )
                      return [t - i, t + a];
              }),
          );
}
var Z = (e) => rb(e, fp(e), pp(e)),
    Eb = R([Z], (e) => e?.dataKey),
    Db = R([ub, ff, Z], sp),
    Ob = (e, t, n, r) => {
        var i = t.reduce((e, t) => {
            if (t.stackId == null) return e;
            var n = e[t.stackId];
            return ((n ??= []), n.push(t), (e[t.stackId] = n), e);
        }, {});
        return Object.fromEntries(
            Object.entries(i).map((t) => {
                var [i, a] = t,
                    o = r ? [...a].reverse() : a;
                return [
                    i,
                    { stackedData: Vo(e, o.map(op), n), graphicalItems: o },
                ];
            }),
        );
    },
    kb = R([Db, ub, jf, Mf], Ob),
    Ab = (e, t, n, r) => {
        var { dataStartIndex: i, dataEndIndex: a } = t;
        if (r == null && n !== `zAxis`) {
            var o = Jo(e, i, a);
            if (o == null || o[0] !== 0 || o[1] !== 0) return o;
        }
    },
    jb = R([tb], (e) => e.allowDataOverflow),
    Mb = (e) => {
        if (e == null || !(`domain` in e)) return Jy;
        if (e.domain != null) return e.domain;
        if (`ticks` in e && e.ticks != null) {
            if (e.type === `number`) {
                var t = xb(e.ticks);
                return [Math.min(...t), Math.max(...t)];
            }
            if (e.type === `category`) return e.ticks.map(String);
        }
        return e?.domain ?? Jy;
    },
    Nb = R([tb], Mb),
    Pb = R([Nb, jb], gf),
    Fb = R([kb, uf, K, Pb], Ab, {
        memoizeOptions: { resultEqualityCheck: lp },
    }),
    Ib = (e) => e.errorBars,
    Lb = (e, t, n) =>
        e
            .flatMap((e) => t[e.id])
            .filter(Boolean)
            .filter((e) => wb(n, e)),
    Rb = function () {
        var e = [...arguments].filter(Boolean);
        if (e.length !== 0) {
            var t = e.flat();
            return [Math.min(...t), Math.max(...t)];
        }
    },
    zb = (e, t, n, r, i) => {
        var a, o;
        if (
            (n.length > 0 &&
                e.forEach((e) => {
                    n.forEach((n) => {
                        var s = r[n.id]?.filter((e) => wb(i, e)),
                            c = Po(e, t.dataKey ?? n.dataKey),
                            l = Tb(e, c, s);
                        if (l.length >= 2) {
                            var u = Math.min(...l),
                                d = Math.max(...l);
                            ((a == null || u < a) && (a = u),
                                (o == null || d > o) && (o = d));
                        }
                        var f = bb(c);
                        f != null &&
                            ((a = a == null ? f[0] : Math.min(a, f[0])),
                            (o = o == null ? f[1] : Math.max(o, f[1])));
                    });
                }),
            t?.dataKey != null &&
                e.forEach((e) => {
                    var n = bb(Po(e, t.dataKey));
                    n != null &&
                        ((a = a == null ? n[0] : Math.min(a, n[0])),
                        (o = o == null ? n[1] : Math.max(o, n[1])));
                }),
            B(a) && B(o))
        )
            return [a, o];
    },
    Bb = R([gb, tb, fb, Ib, K], zb, {
        memoizeOptions: { resultEqualityCheck: lp },
    });
function Vb(e) {
    var { value: t } = e;
    if (jn(t) || t instanceof Date) return t;
}
var Hb = (e, t, n) => {
        var r = e.map(Vb).filter((e) => e != null);
        return n && (t.dataKey == null || (t.allowDuplicatedCategory && Fn(r)))
            ? be(0, e.length)
            : t.allowDuplicatedCategory
              ? r
              : Array.from(new Set(r));
    },
    Ub = (e) => e.referenceElements.dots,
    Wb = (e, t, n) =>
        e
            .filter((e) => e.ifOverflow === `extendDomain`)
            .filter((e) => (t === `xAxis` ? e.xAxisId === n : e.yAxisId === n)),
    Gb = R([Ub, K, ap], Wb),
    Kb = (e) => e.referenceElements.areas,
    qb = R([Kb, K, ap], Wb),
    Jb = (e) => e.referenceElements.lines,
    Yb = R([Jb, K, ap], Wb),
    Xb = (e, t) => {
        if (e != null) {
            var n = xb(e.map((e) => (t === `xAxis` ? e.x : e.y)));
            if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
        }
    },
    Zb = R(Gb, K, Xb),
    Qb = (e, t) => {
        if (e != null) {
            var n = xb(
                e.flatMap((e) => [
                    t === `xAxis` ? e.x1 : e.y1,
                    t === `xAxis` ? e.x2 : e.y2,
                ]),
            );
            if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
        }
    },
    $b = R([qb, K], Qb);
function ex(e) {
    if (e.x != null) return xb([e.x]);
    var t = e.segment?.map((e) => e.x);
    return t == null || t.length === 0 ? [] : xb(t);
}
function tx(e) {
    if (e.y != null) return xb([e.y]);
    var t = e.segment?.map((e) => e.y);
    return t == null || t.length === 0 ? [] : xb(t);
}
var nx = (e, t) => {
        if (e != null) {
            var n = e.flatMap((e) => (t === `xAxis` ? ex(e) : tx(e)));
            if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
        }
    },
    rx = R(Zb, R([Yb, K], nx), $b, (e, t, n) => Rb(e, n, t)),
    ix = (e, t, n, r, i, a, o, s) =>
        n ??
        _f(
            t,
            (o === `vertical` && s === `xAxis`) ||
                (o === `horizontal` && s === `yAxis`)
                ? Rb(r, a, i)
                : Rb(a, i),
            e.allowDataOverflow,
        ),
    ax = R([tb, Nb, Pb, Fb, Bb, rx, H, K], ix, {
        memoizeOptions: { resultEqualityCheck: lp },
    }),
    ox = [0, 1],
    sx = (e, t, n, r, i, a, o) => {
        if ((e != null && n != null && n.length !== 0) || o !== void 0) {
            var { dataKey: s, type: c } = e,
                l = Io(t, a);
            return l && s == null
                ? be(0, n?.length ?? 0)
                : c === `category`
                  ? Hb(r, e, l)
                  : i === `expand`
                    ? ox
                    : o;
        }
    },
    cx = R([tb, H, gb, vb, jf, K, ax], sx),
    lx = R([tb, ib, Nf], zy),
    ux = (e, t, n) => {
        var { niceTicks: r } = t;
        if (r !== `none`) {
            var i = Mb(t),
                a = Array.isArray(i) && (i[0] === `auto` || i[1] === `auto`);
            if (
                (r === `snap125` || r === `adaptive`) &&
                t != null &&
                t.tickCount &&
                mf(e)
            ) {
                if (a) return Tf(e, t.tickCount, t.allowDecimals, r);
                if (t.type === `number`)
                    return Ef(e, t.tickCount, t.allowDecimals, r);
            }
            if (r === `auto` && n === `linear` && t != null && t.tickCount) {
                if (a && mf(e))
                    return Tf(e, t.tickCount, t.allowDecimals, `adaptive`);
                if (t.type === `number` && mf(e))
                    return Ef(e, t.tickCount, t.allowDecimals, `adaptive`);
            }
        }
    },
    dx = R([cx, rb, lx], ux),
    fx = (e, t, n, r) => {
        if (
            r !== `angleAxis` &&
            e?.type === `number` &&
            mf(t) &&
            Array.isArray(n) &&
            n.length > 0
        ) {
            var i = t[0],
                a = n[0] ?? 0,
                o = t[1],
                s = n[n.length - 1] ?? 0;
            return [Math.min(i, a), Math.max(o, s)];
        }
        return t;
    },
    px = R([tb, cx, dx, K], fx),
    mx = R(
        R(vb, tb, (e, t) => {
            if (t && t.type === `number`) {
                var n = 1 / 0,
                    r = Array.from(xb(e.map((e) => e.value))).sort(
                        (e, t) => e - t,
                    ),
                    i = r[0],
                    a = r[r.length - 1];
                if (i == null || a == null) return 1 / 0;
                var o = a - i;
                if (o === 0) return 1 / 0;
                for (var s = 0; s < r.length - 1; s++) {
                    var c = r[s],
                        l = r[s + 1];
                    if (c != null && l != null) {
                        var u = l - c;
                        n = Math.min(n, u);
                    }
                }
                return n / o;
            }
        }),
        H,
        kf,
        V,
        (e, t, n, r, i) => i,
        (e, t, n, r, i) => {
            if (!B(e)) return 0;
            var a = t === `vertical` ? r.height : r.width;
            if (i === `gap`) return (e * a) / 2;
            if (i === `no-gap`) {
                var o = Pn(n, e * a),
                    s = (e * a) / 2;
                return s - o - ((s - o) / a) * o;
            }
            return 0;
        },
    ),
    hx = (e, t, n) => {
        var r = Xy(e, t);
        return r == null || typeof r.padding != `string`
            ? 0
            : mx(e, `xAxis`, t, n, r.padding);
    },
    gx = (e, t, n) => {
        var r = Qy(e, t);
        return r == null || typeof r.padding != `string`
            ? 0
            : mx(e, `yAxis`, t, n, r.padding);
    },
    _x = R(Xy, hx, (e, t) => {
        if (e == null) return { left: 0, right: 0 };
        var { padding: n } = e;
        return typeof n == `string`
            ? { left: t, right: t }
            : { left: (n.left ?? 0) + t, right: (n.right ?? 0) + t };
    }),
    vx = R(Qy, gx, (e, t) => {
        if (e == null) return { top: 0, bottom: 0 };
        var { padding: n } = e;
        return typeof n == `string`
            ? { top: t, bottom: t }
            : { top: (n.top ?? 0) + t, bottom: (n.bottom ?? 0) + t };
    }),
    yx = R([V, _x, ws, Cs, (e, t, n) => n], (e, t, n, r, i) => {
        var { padding: a } = r;
        return i
            ? [a.left, n.width - a.right]
            : [e.left + t.left, e.left + e.width - t.right];
    }),
    bx = R([V, H, vx, ws, Cs, (e, t, n) => n], (e, t, n, r, i, a) => {
        var { padding: o } = i;
        return a
            ? [r.height - o.bottom, o.top]
            : t === `horizontal`
              ? [e.top + e.height - n.bottom, e.top + n.top]
              : [e.top + n.top, e.top + e.height - n.bottom];
    }),
    xx = (e, t, n, r) => {
        switch (t) {
            case `xAxis`:
                return yx(e, n, r);
            case `yAxis`:
                return bx(e, n, r);
            case `zAxis`:
                return eb(e, n)?.range;
            case `angleAxis`:
                return np(e);
            case `radiusAxis`:
                return rp(e, n);
            default:
                return;
        }
    },
    Sx = R([tb, xx], Vf),
    Cx = R([tb, lx, R([lx, px], hp), Sx], Iy),
    wx = (e, t, n, r) => {
        if (n != null && n.dataKey != null) {
            var { type: i, scale: a } = n;
            if (Io(e, r) && (i === `number` || a !== `auto`))
                return t.map((e) => e.value);
        }
    },
    Tx = R([H, vb, rb, K], wx),
    Ex = R([Cx], mp);
(R([Cx], Hy), R([Cx, Cb], Vy), R([lb, Ib, K], Lb));
function Dx(e, t) {
    return e.id < t.id ? -1 : +(e.id > t.id);
}
var Ox = (e, t) => t,
    kx = (e, t, n) => n,
    Ax = R(os, Ox, kx, (e, t, n) =>
        e
            .filter((e) => e.orientation === t)
            .filter((e) => e.mirror === n)
            .sort(Dx),
    ),
    jx = R(ss, Ox, kx, (e, t, n) =>
        e
            .filter((e) => e.orientation === t)
            .filter((e) => e.mirror === n)
            .sort(Dx),
    ),
    Mx = (e, t) => ({ width: e.width, height: t.height }),
    Nx = (e, t) => ({
        width: typeof t.width == `number` ? t.width : 60,
        height: e.height,
    }),
    Px = R(V, Xy, Mx),
    Fx = (e, t, n) => {
        switch (t) {
            case `top`:
                return e.top;
            case `bottom`:
                return n - e.bottom;
            default:
                return 0;
        }
    },
    Ix = (e, t, n) => {
        switch (t) {
            case `left`:
                return e.left;
            case `right`:
                return n - e.right;
            default:
                return 0;
        }
    },
    Lx = R(rs, V, Ax, Ox, kx, (e, t, n, r, i) => {
        var a = {},
            o;
        return (
            n.forEach((n) => {
                var s = Mx(t, n);
                o ??= Fx(t, r, e);
                var c = (r === `top` && !i) || (r === `bottom` && i);
                ((a[n.id] = o - Number(c) * s.height),
                    (o += (c ? -1 : 1) * s.height));
            }),
            a
        );
    }),
    Rx = R(ns, V, jx, Ox, kx, (e, t, n, r, i) => {
        var a = {},
            o;
        return (
            n.forEach((n) => {
                var s = Nx(t, n);
                o ??= Ix(t, r, e);
                var c = (r === `left` && !i) || (r === `right` && i);
                ((a[n.id] = o - Number(c) * s.width),
                    (o += (c ? -1 : 1) * s.width));
            }),
            a
        );
    }),
    zx = R(
        [
            V,
            Xy,
            (e, t) => {
                var n = Xy(e, t);
                if (n != null) return Lx(e, n.orientation, n.mirror);
            },
            (e, t) => t,
        ],
        (e, t, n, r) => {
            if (t != null) {
                var i = n?.[r];
                return i == null ? { x: e.left, y: 0 } : { x: e.left, y: i };
            }
        },
    ),
    Bx = R(
        [
            V,
            Qy,
            (e, t) => {
                var n = Qy(e, t);
                if (n != null) return Rx(e, n.orientation, n.mirror);
            },
            (e, t) => t,
        ],
        (e, t, n, r) => {
            if (t != null) {
                var i = n?.[r];
                return i == null ? { x: 0, y: e.top } : { x: i, y: e.top };
            }
        },
    ),
    Vx = R(V, Qy, (e, t) => ({
        width: typeof t.width == `number` ? t.width : 60,
        height: e.height,
    })),
    Hx = (e, t, n) => {
        switch (t) {
            case `xAxis`:
                return Px(e, n).width;
            case `yAxis`:
                return Vx(e, n).height;
            default:
                return;
        }
    },
    Ux = (e, t, n, r) => {
        if (n != null) {
            var { allowDuplicatedCategory: i, type: a, dataKey: o } = n,
                s = Io(e, r),
                c = t.map((e) => e.value);
            if (o && s && a === `category` && i && Fn(c)) return c;
        }
    },
    Wx = R([H, vb, tb, K], Ux),
    Gx = R([H, nb, lx, Ex, Wx, Tx, xx, dx, K], (e, t, n, r, i, a, o, s, c) => {
        if (t != null) {
            var l = Io(e, c);
            return {
                angle: t.angle,
                interval: t.interval,
                minTickGap: t.minTickGap,
                orientation: t.orientation,
                tick: t.tick,
                tickCount: t.tickCount,
                tickFormatter: t.tickFormatter,
                ticks: t.ticks,
                type: t.type,
                unit: t.unit,
                axisType: c,
                categoricalDomain: a,
                duplicateDomain: i,
                isCategorical: l,
                niceTicks: s,
                range: o,
                realScaleType: n,
                scale: r,
            };
        }
    }),
    Kx = R([H, rb, lx, Ex, dx, xx, Wx, Tx, K], (e, t, n, r, i, a, o, s, c) => {
        if (t != null && r != null) {
            var l = Io(e, c),
                { type: u, ticks: d, tickCount: f } = t,
                p =
                    n === `scaleBand` && typeof r.bandwidth == `function`
                        ? r.bandwidth() / 2
                        : 2,
                m = u === `category` && r.bandwidth ? r.bandwidth() / p : 0;
            m =
                c === `angleAxis` && a != null && a.length >= 2
                    ? On(a[0] - a[1]) * 2 * m
                    : m;
            var h = d || i;
            return h
                ? h
                      .map((e, t) => {
                          var n = o ? o.indexOf(e) : e,
                              i = r.map(n);
                          return B(i)
                              ? {
                                    index: t,
                                    coordinate: i + m,
                                    value: e,
                                    offset: m,
                                }
                              : null;
                      })
                      .filter(zn)
                : l && s
                  ? s
                        .map((e, t) => {
                            var n = r.map(e);
                            return B(n)
                                ? {
                                      coordinate: n + m,
                                      value: e,
                                      index: t,
                                      offset: m,
                                  }
                                : null;
                        })
                        .filter(zn)
                  : r.ticks
                    ? r
                          .ticks(f)
                          .map((e, t) => {
                              var n = r.map(e);
                              return B(n)
                                  ? {
                                        coordinate: n + m,
                                        value: e,
                                        index: t,
                                        offset: m,
                                    }
                                  : null;
                          })
                          .filter(zn)
                    : r
                          .domain()
                          .map((e, t) => {
                              var n = r.map(e);
                              return B(n)
                                  ? {
                                        coordinate: n + m,
                                        value: o ? o[e] : e,
                                        index: t,
                                        offset: m,
                                    }
                                  : null;
                          })
                          .filter(zn);
        }
    }),
    qx = R([H, rb, Ex, xx, Wx, Tx, K], (e, t, n, r, i, a, o) => {
        if (t != null && n != null && r != null && r[0] !== r[1]) {
            var s = Io(e, o),
                { tickCount: c } = t,
                l = 0;
            return (
                (l =
                    o === `angleAxis` && r?.length >= 2
                        ? On(r[0] - r[1]) * 2 * l
                        : l),
                s && a
                    ? a
                          .map((e, t) => {
                              var r = n.map(e);
                              return B(r)
                                  ? {
                                        coordinate: r + l,
                                        value: e,
                                        index: t,
                                        offset: l,
                                    }
                                  : null;
                          })
                          .filter(zn)
                    : n.ticks
                      ? n
                            .ticks(c)
                            .map((e, t) => {
                                var r = n.map(e);
                                return B(r)
                                    ? {
                                          coordinate: r + l,
                                          value: e,
                                          index: t,
                                          offset: l,
                                      }
                                    : null;
                            })
                            .filter(zn)
                      : n
                            .domain()
                            .map((e, t) => {
                                var r = n.map(e);
                                return B(r)
                                    ? {
                                          coordinate: r + l,
                                          value: i ? i[e] : e,
                                          index: t,
                                          offset: l,
                                      }
                                    : null;
                            })
                            .filter(zn)
            );
        }
    }),
    Jx = R(tb, Ex, (e, t) => {
        if (e != null && t != null) return Wy(Wy({}, e), {}, { scale: t });
    });
R(
    (e, t, n) => eb(e, n),
    R([R([tb, lx, cx, Sx], Iy)], mp),
    (e, t) => {
        if (e != null && t != null) return Wy(Wy({}, e), {}, { scale: t });
    },
);
var Yx = R([H, os, ss], (e, t, n) => {
    switch (e) {
        case `horizontal`:
            return t.some((e) => e.reversed)
                ? `right-to-left`
                : `left-to-right`;
        case `vertical`:
            return n.some((e) => e.reversed)
                ? `bottom-to-top`
                : `top-to-bottom`;
        case `centric`:
        case `radial`:
            return `left-to-right`;
        default:
            return;
    }
});
R([(e, t, n) => e.renderedTicks[t]?.[n]], (e) => {
    if (e && e.length !== 0)
        return (t) => {
            var n = 1 / 0,
                r = e[0];
            for (var i of e) {
                var a = Math.abs(i.coordinate - t);
                a < n && ((n = a), (r = i));
            }
            return r?.value;
        };
});
var Xx = (e) => e.options.defaultTooltipEventType,
    Zx = (e) => e.options.validateTooltipEventTypes;
function Qx(e, t, n) {
    if (e == null) return t;
    var r = e ? `axis` : `item`;
    return n == null ? t : n.includes(r) ? r : t;
}
function $x(e, t) {
    return Qx(t, Xx(e), Zx(e));
}
function eS(e) {
    return L((t) => $x(t, e));
}
var tS = (e, t) => {
        var n,
            r = Number(t);
        if (!(kn(r) || t == null))
            return r >= 0
                ? e == null || (n = e[r]) == null
                    ? void 0
                    : n.value
                : void 0;
    },
    nS = (e) => e.tooltip.settings,
    rS = {
        active: !1,
        index: null,
        dataKey: void 0,
        graphicalItemId: void 0,
        coordinate: void 0,
    },
    iS = Ma({
        name: `tooltip`,
        initialState: {
            itemInteraction: { click: rS, hover: rS },
            axisInteraction: { click: rS, hover: rS },
            keyboardInteraction: rS,
            syncInteraction: {
                active: !1,
                index: null,
                dataKey: void 0,
                label: void 0,
                coordinate: void 0,
                sourceViewBox: void 0,
                graphicalItemId: void 0,
            },
            tooltipItemPayloads: [],
            settings: {
                shared: void 0,
                trigger: `hover`,
                axisId: 0,
                active: !1,
                defaultIndex: void 0,
            },
        },
        reducers: {
            addTooltipEntrySettings: {
                reducer(e, t) {
                    e.tooltipItemPayloads.push(U(t.payload));
                },
                prepare: z(),
            },
            replaceTooltipEntrySettings: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload,
                        i = ia(e).tooltipItemPayloads.indexOf(U(n));
                    i > -1 && (e.tooltipItemPayloads[i] = U(r));
                },
                prepare: z(),
            },
            removeTooltipEntrySettings: {
                reducer(e, t) {
                    var n = ia(e).tooltipItemPayloads.indexOf(U(t.payload));
                    n > -1 && e.tooltipItemPayloads.splice(n, 1);
                },
                prepare: z(),
            },
            setTooltipSettingsState(e, t) {
                e.settings = t.payload;
            },
            setActiveMouseOverItemIndex(e, t) {
                ((e.syncInteraction.active = !1),
                    (e.keyboardInteraction.active = !1),
                    (e.itemInteraction.hover.active = !0),
                    (e.itemInteraction.hover.index = t.payload.activeIndex),
                    (e.itemInteraction.hover.dataKey = t.payload.activeDataKey),
                    (e.itemInteraction.hover.graphicalItemId =
                        t.payload.activeGraphicalItemId),
                    (e.itemInteraction.hover.coordinate =
                        t.payload.activeCoordinate));
            },
            mouseLeaveChart(e) {
                ((e.itemInteraction.hover.active = !1),
                    (e.axisInteraction.hover.active = !1));
            },
            mouseLeaveItem(e) {
                e.itemInteraction.hover.active = !1;
            },
            setActiveClickItemIndex(e, t) {
                ((e.syncInteraction.active = !1),
                    (e.itemInteraction.click.active = !0),
                    (e.keyboardInteraction.active = !1),
                    (e.itemInteraction.click.index = t.payload.activeIndex),
                    (e.itemInteraction.click.dataKey = t.payload.activeDataKey),
                    (e.itemInteraction.click.graphicalItemId =
                        t.payload.activeGraphicalItemId),
                    (e.itemInteraction.click.coordinate =
                        t.payload.activeCoordinate));
            },
            setMouseOverAxisIndex(e, t) {
                ((e.syncInteraction.active = !1),
                    (e.axisInteraction.hover.active = !0),
                    (e.keyboardInteraction.active = !1),
                    (e.axisInteraction.hover.index = t.payload.activeIndex),
                    (e.axisInteraction.hover.dataKey = t.payload.activeDataKey),
                    (e.axisInteraction.hover.coordinate =
                        t.payload.activeCoordinate));
            },
            setMouseClickAxisIndex(e, t) {
                ((e.syncInteraction.active = !1),
                    (e.keyboardInteraction.active = !1),
                    (e.axisInteraction.click.active = !0),
                    (e.axisInteraction.click.index = t.payload.activeIndex),
                    (e.axisInteraction.click.dataKey = t.payload.activeDataKey),
                    (e.axisInteraction.click.coordinate =
                        t.payload.activeCoordinate));
            },
            setSyncInteraction(e, t) {
                e.syncInteraction = t.payload;
            },
            setKeyboardInteraction(e, t) {
                ((e.keyboardInteraction.active = t.payload.active),
                    (e.keyboardInteraction.index = t.payload.activeIndex),
                    (e.keyboardInteraction.coordinate =
                        t.payload.activeCoordinate));
            },
        },
    }),
    {
        addTooltipEntrySettings: aS,
        replaceTooltipEntrySettings: oS,
        removeTooltipEntrySettings: sS,
        setTooltipSettingsState: cS,
        setActiveMouseOverItemIndex: lS,
        mouseLeaveItem: uS,
        mouseLeaveChart: dS,
        setActiveClickItemIndex: fS,
        setMouseOverAxisIndex: pS,
        setMouseClickAxisIndex: mS,
        setSyncInteraction: hS,
        setKeyboardInteraction: gS,
    } = iS.actions,
    _S = iS.reducer;
function vS(e, t) {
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
function yS(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? vS(Object(n), !0).forEach(function (t) {
                  bS(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : vS(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function bS(e, t, n) {
    return (
        (t = xS(t)) in e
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
function xS(e) {
    var t = SS(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function SS(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function CS(e, t, n) {
    return t === `axis`
        ? n === `click`
            ? e.axisInteraction.click
            : e.axisInteraction.hover
        : n === `click`
          ? e.itemInteraction.click
          : e.itemInteraction.hover;
}
function wS(e) {
    return e.index != null;
}
var TS = (e, t, n, r) => {
    if (t == null) return rS;
    var i = CS(e, t, n);
    if (i == null) return rS;
    if (i.active) return i;
    if (e.keyboardInteraction.active) return e.keyboardInteraction;
    if (e.syncInteraction.active && e.syncInteraction.index != null)
        return e.syncInteraction;
    var a = e.settings.active === !0;
    if (wS(i)) {
        if (a) return yS(yS({}, i), {}, { active: !0 });
    } else if (r != null)
        return {
            active: !0,
            coordinate: void 0,
            dataKey: void 0,
            index: r,
            graphicalItemId: void 0,
        };
    return yS(yS({}, rS), {}, { coordinate: i.coordinate });
};
function ES(e) {
    if (typeof e == `number`) return Number.isFinite(e) ? e : void 0;
    if (e instanceof Date) {
        var t = e.valueOf();
        return Number.isFinite(t) ? t : void 0;
    }
    var n = Number(e);
    return Number.isFinite(n) ? n : void 0;
}
function DS(e, t) {
    var n = ES(e),
        r = t[0],
        i = t[1];
    return n !== void 0 && n >= Math.min(r, i) && n <= Math.max(r, i);
}
function OS(e, t, n) {
    if (n == null || t == null) return !0;
    var r = Po(e, t);
    return r == null || !mf(n) || DS(r, n);
}
var kS = (e, t, n, r) => {
        var i = e?.index;
        if (i == null) return null;
        var a = Number(i);
        if (!B(a)) return i;
        var o = 0,
            s = 1 / 0;
        t.length > 0 && (s = t.length - 1);
        var c = Math.max(o, Math.min(a, s)),
            l = t[c];
        return l == null || OS(l, n, r) ? String(c) : null;
    },
    AS = (e, t, n, r, i, a, o) => {
        if (a != null) {
            var s = o[0]?.getPosition(a);
            if (s != null) return s;
            var c = i?.[Number(a)];
            if (c)
                switch (n) {
                    case `horizontal`:
                        return { x: c.coordinate, y: (r.top + t) / 2 };
                    default:
                        return { x: (r.left + e) / 2, y: c.coordinate };
                }
        }
    },
    jS = (e, t, n, r) => {
        if (t === `axis`) return e.tooltipItemPayloads;
        if (e.tooltipItemPayloads.length === 0) return [];
        var i =
            n === `hover`
                ? e.itemInteraction.hover.graphicalItemId
                : e.itemInteraction.click.graphicalItemId;
        if (e.syncInteraction.active && i == null) return e.tooltipItemPayloads;
        if (i == null && r != null) {
            var a = e.tooltipItemPayloads[0];
            return a == null ? [] : [a];
        }
        return e.tooltipItemPayloads.filter(
            (e) => e.settings?.graphicalItemId === i,
        );
    },
    MS = (e) => e.options.tooltipPayloadSearcher,
    NS = (e) => e.tooltip;
function PS(e, t) {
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
function FS(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? PS(Object(n), !0).forEach(function (t) {
                  IS(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : PS(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function IS(e, t, n) {
    return (
        (t = LS(t)) in e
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
function LS(e) {
    var t = RS(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function RS(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function zS(e) {
    if (typeof e == `string` || typeof e == `number`) return e;
}
function BS(e) {
    if (typeof e == `string` || typeof e == `number` || typeof e == `boolean`)
        return e;
}
function VS(e) {
    if (typeof e == `string` || typeof e == `number`) return e;
    if (typeof e == `function`) return (t) => e(t);
}
function HS(e) {
    if (typeof e == `string`) return e;
}
function US(e) {
    if (typeof e == `object` && e)
        return {
            name: `name` in e ? zS(e.name) : void 0,
            unit: `unit` in e ? BS(e.unit) : void 0,
            dataKey: `dataKey` in e ? VS(e.dataKey) : void 0,
            payload: `payload` in e ? e.payload : void 0,
            color: `color` in e ? HS(e.color) : void 0,
            fill: `fill` in e ? HS(e.fill) : void 0,
        };
}
function WS(e, t) {
    return e ?? t;
}
var GS = (e, t, n, r, i, a, o) => {
        if (t != null && a != null) {
            var {
                chartData: s,
                computedData: c,
                dataStartIndex: l,
                dataEndIndex: u,
            } = n;
            return e.reduce((e, n) => {
                var { dataDefinedOnItem: d, settings: f } = n,
                    p = WS(d, s),
                    m = Array.isArray(p) ? Do(p, l, u) : p,
                    h = f?.dataKey ?? r,
                    g = f?.nameKey,
                    _ =
                        r &&
                        Array.isArray(m) &&
                        !Array.isArray(m[0]) &&
                        o === `axis`
                            ? Ln(m, r, i)
                            : a(m, t, c, g);
                return (
                    Array.isArray(_)
                        ? _.forEach((t) => {
                              var n = US(t),
                                  r = n?.name,
                                  i = n?.dataKey,
                                  a = n?.payload,
                                  o = FS(
                                      FS({}, f),
                                      {},
                                      {
                                          name: r,
                                          unit: n?.unit,
                                          color: n?.color ?? f?.color,
                                          fill: n?.fill ?? f?.fill,
                                      },
                                  );
                              e.push(
                                  Qo({
                                      tooltipEntrySettings: o,
                                      dataKey: i,
                                      payload: a,
                                      value: Po(a, i),
                                      name: r == null ? void 0 : String(r),
                                  }),
                              );
                          })
                        : e.push(
                              Qo({
                                  tooltipEntrySettings: f,
                                  dataKey: h,
                                  payload: _,
                                  value: Po(_, h),
                                  name: Po(_, g) ?? f?.name,
                              }),
                          ),
                    e
                );
            }, []);
        }
    },
    KS = R([Z, ib, Nf], zy),
    qS = R(
        [
            R(
                [
                    (e) => e.graphicalItems.cartesianItems,
                    (e) => e.graphicalItems.polarItems,
                ],
                (e, t) => [...e, ...t],
            ),
            Z,
            R([fp, pp], ab),
        ],
        cb,
        { memoizeOptions: { resultEqualityCheck: up } },
    ),
    JS = R([qS], (e) => e.filter(cp)),
    YS = R(
        [R([qS], pb, { memoizeOptions: { resultEqualityCheck: up } }), uf],
        hb,
    ),
    XS = R([JS, uf, Z], sp),
    ZS = R([YS, Z, qS], _b),
    QS = R([Z], Mb),
    $S = R([QS, R([Z], (e) => e.allowDataOverflow)], gf),
    eC = R([R([XS, R([qS], (e) => e.filter(cp)), jf, Mf], Ob), uf, fp, $S], Ab),
    tC = R([YS, Z, R([qS], db), Ib, fp], zb, {
        memoizeOptions: { resultEqualityCheck: lp },
    }),
    nC = R([R([Ub, fp, pp], Wb), fp], Xb),
    rC = R([R([Kb, fp, pp], Wb), fp], Qb),
    iC = R(
        [
            Z,
            H,
            YS,
            ZS,
            jf,
            fp,
            R(
                [
                    Z,
                    QS,
                    $S,
                    eC,
                    tC,
                    R([nC, R([R([Jb, fp, pp], Wb), fp], nx), rC], Rb),
                    H,
                    fp,
                ],
                ix,
            ),
        ],
        sx,
    ),
    aC = R([Z, iC, R([iC, Z, KS], ux), fp], fx),
    oC = (e) => xx(e, fp(e), pp(e), !1),
    sC = R([Z, oC], Vf),
    cC = R([R([Z, KS, aC, sC], Iy)], mp),
    lC = R(
        [H, Z, KS, cC, oC, R([H, ZS, Z, fp], Ux), R([H, ZS, Z, fp], wx), fp],
        (e, t, n, r, i, a, o, s) => {
            if (t) {
                var { type: c } = t,
                    l = Io(e, s);
                if (r) {
                    var u =
                            n === `scaleBand` && r.bandwidth
                                ? r.bandwidth() / 2
                                : 2,
                        d =
                            c === `category` && r.bandwidth
                                ? r.bandwidth() / u
                                : 0;
                    return (
                        (d =
                            s === `angleAxis` && i != null && i?.length >= 2
                                ? On(i[0] - i[1]) * 2 * d
                                : d),
                        l && o
                            ? o
                                  .map((e, t) => {
                                      var n = r.map(e);
                                      return B(n)
                                          ? {
                                                coordinate: n + d,
                                                value: e,
                                                index: t,
                                                offset: d,
                                            }
                                          : null;
                                  })
                                  .filter(zn)
                            : r
                                  .domain()
                                  .map((e, t) => {
                                      var n = r.map(e);
                                      return B(n)
                                          ? {
                                                coordinate: n + d,
                                                value: a ? a[e] : e,
                                                index: t,
                                                offset: d,
                                            }
                                          : null;
                                  })
                                  .filter(zn)
                    );
                }
            }
        },
    ),
    uC = R([Xx, Zx, nS], (e, t, n) => Qx(n.shared, e, t)),
    dC = (e) => e.tooltip.settings.trigger,
    fC = (e) => e.tooltip.settings.defaultIndex,
    pC = R([NS, uC, dC, fC], TS),
    mC = R([pC, YS, Eb, iC], kS),
    hC = R([lC, mC], tS),
    gC = R([pC], (e) => {
        if (e) return e.dataKey;
    }),
    _C = R([pC], (e) => {
        if (e) return e.graphicalItemId;
    }),
    vC = R([NS, uC, dC, fC], jS),
    yC = R([pC, R([ns, rs, H, V, lC, fC, vC], AS)], (e, t) =>
        e != null && e.coordinate ? e.coordinate : t,
    ),
    bC = R([pC], (e) => e?.active ?? !1),
    xC = R([R([vC, mC, uf, Eb, hC, MS, uC], GS)], (e) => {
        if (e != null) {
            var t = e.map((e) => e.payload).filter((e) => e != null);
            return Array.from(new Set(t));
        }
    });
function SC(e, t) {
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
function CC(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? SC(Object(n), !0).forEach(function (t) {
                  wC(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : SC(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function wC(e, t, n) {
    return (
        (t = TC(t)) in e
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
function TC(e) {
    var t = EC(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function EC(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var DC = () => L(Z),
    OC = () => {
        var e = DC(),
            t = L(lC),
            n = L(cC);
        return Zo(!e || !n ? void 0 : CC(CC({}, e), {}, { scale: n }), t);
    };
function kC(e, t) {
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
function AC(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? kC(Object(n), !0).forEach(function (t) {
                  jC(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : kC(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function jC(e, t, n) {
    return (
        (t = MC(t)) in e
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
function MC(e) {
    var t = NC(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function NC(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var PC = (e, t, n, r) => {
        var i = t.find((e) => e && e.index === n);
        if (i) {
            if (e === `horizontal`) return { x: i.coordinate, y: r.relativeY };
            if (e === `vertical`) return { x: r.relativeX, y: i.coordinate };
        }
        return { x: 0, y: 0 };
    },
    FC = (e, t, n, r) => {
        var i = t.find((e) => e && e.index === n);
        if (i) {
            if (e === `centric`) {
                var a = i.coordinate,
                    { radius: o } = r;
                return AC(
                    AC(AC({}, r), zd(r.cx, r.cy, o, a)),
                    {},
                    { angle: a, radius: o },
                );
            }
            var s = i.coordinate,
                { angle: c } = r;
            return AC(
                AC(AC({}, r), zd(r.cx, r.cy, s, c)),
                {},
                { angle: c, radius: s },
            );
        }
        return {
            angle: 0,
            clockWise: !1,
            cx: 0,
            cy: 0,
            endAngle: 0,
            innerRadius: 0,
            outerRadius: 0,
            radius: 0,
            startAngle: 0,
            x: 0,
            y: 0,
        };
    };
function IC(e, t) {
    var { relativeX: n, relativeY: r } = e;
    return (
        n >= t.left &&
        n <= t.left + t.width &&
        r >= t.top &&
        r <= t.top + t.height
    );
}
var LC = (e, t, n, r, i) => {
        var a = t?.length ?? 0;
        if (a <= 1 || e == null) return 0;
        if (
            r === `angleAxis` &&
            i != null &&
            Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6
        )
            for (var o = 0; o < a; o++) {
                var s = o > 0 ? n[o - 1]?.coordinate : n[a - 1]?.coordinate,
                    c = n[o]?.coordinate,
                    l = o >= a - 1 ? n[0]?.coordinate : n[o + 1]?.coordinate,
                    u = void 0;
                if (s != null && c != null && l != null) {
                    if (On(c - s) !== On(l - c)) {
                        var d = [];
                        if (On(l - c) === On(i[1] - i[0])) {
                            u = l;
                            var f = c + i[1] - i[0];
                            ((d[0] = Math.min(f, (f + s) / 2)),
                                (d[1] = Math.max(f, (f + s) / 2)));
                        } else {
                            u = s;
                            var p = l + i[1] - i[0];
                            ((d[0] = Math.min(c, (p + c) / 2)),
                                (d[1] = Math.max(c, (p + c) / 2)));
                        }
                        var m = [
                            Math.min(c, (u + c) / 2),
                            Math.max(c, (u + c) / 2),
                        ];
                        if ((e > m[0] && e <= m[1]) || (e >= d[0] && e <= d[1]))
                            return n[o]?.index;
                    } else {
                        var h = Math.min(s, l),
                            g = Math.max(s, l);
                        if (e > (h + c) / 2 && e <= (g + c) / 2)
                            return n[o]?.index;
                    }
                }
            }
        else if (t)
            for (var _ = 0; _ < a; _++) {
                var v = t[_];
                if (v != null) {
                    var y = t[_ + 1],
                        b = t[_ - 1];
                    if (
                        (_ === 0 &&
                            y != null &&
                            e <= (v.coordinate + y.coordinate) / 2) ||
                        (_ === a - 1 &&
                            b != null &&
                            e > (v.coordinate + b.coordinate) / 2) ||
                        (_ > 0 &&
                            _ < a - 1 &&
                            b != null &&
                            y != null &&
                            e > (v.coordinate + b.coordinate) / 2 &&
                            e <= (v.coordinate + y.coordinate) / 2)
                    )
                        return v.index;
                }
            }
        return -1;
    },
    RC = () => L(Nf),
    zC = (e, t) => t,
    BC = (e, t, n) => n,
    VC = (e, t, n, r) => r,
    HC = R(lC, (e) => _e(e, (e) => e.coordinate)),
    UC = R([NS, zC, BC, VC], TS),
    WC = R([UC, YS, Eb, iC], kS),
    GC = (e, t, n) => {
        if (t != null) {
            var r = NS(e);
            return t === `axis`
                ? n === `hover`
                    ? r.axisInteraction.hover.dataKey
                    : r.axisInteraction.click.dataKey
                : n === `hover`
                  ? r.itemInteraction.hover.dataKey
                  : r.itemInteraction.click.dataKey;
        }
    },
    KC = R([NS, zC, BC, VC], jS),
    qC = R([ns, rs, H, V, lC, VC, KC], AS),
    JC = R([UC, qC], (e, t) => e.coordinate ?? t),
    YC = R([lC, WC], tS),
    XC = R([KC, WC, uf, Eb, YC, MS, zC], GS),
    ZC = R([UC, WC], (e, t) => ({
        isActive: e.active && t != null,
        activeIndex: t,
    })),
    QC = (e, t, n, r, i, a, o) => {
        if (e && n && r && i && IC(e, o)) {
            var s = LC(es(e, t), a, i, n, r),
                c = PC(t, i, s, e);
            return { activeIndex: String(s), activeCoordinate: c };
        }
    },
    $C = (e, t, n, r, i, a, o) => {
        if (e && r && i && a && n) {
            var s = Gd(e, n);
            if (s) {
                var c = LC(ts(s, t), o, a, r, i),
                    l = FC(t, a, c, s);
                return { activeIndex: String(c), activeCoordinate: l };
            }
        }
    },
    ew = (e, t, n, r, i, a, o, s) => {
        if (e && t && r && i && a)
            return t === `horizontal` || t === `vertical`
                ? QC(e, t, r, i, a, o, s)
                : $C(e, t, n, r, i, a, o);
    },
    tw = R(
        (e) => e.zIndex.zIndexMap,
        (e, t) => t,
        (e, t, n) => n,
        (e, t, n) => {
            if (t != null) {
                var r = e[t];
                if (r != null) return n ? r.panoramaElement : r.element;
            }
        },
    ),
    nw = R(
        (e) => e.zIndex.zIndexMap,
        (e) => {
            var t = Object.keys(e)
                .map((e) => parseInt(e, 10))
                .concat(Object.values(Rf));
            return Array.from(new Set(t)).sort((e, t) => e - t);
        },
        { memoizeOptions: { resultEqualityCheck: dp } },
    );
function rw(e, t) {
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
function iw(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? rw(Object(n), !0).forEach(function (t) {
                  aw(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : rw(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function aw(e, t, n) {
    return (
        (t = ow(t)) in e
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
function ow(e) {
    var t = sw(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function sw(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var cw = {
        zIndexMap: Object.values(Rf).reduce(
            (e, t) =>
                iw(
                    iw({}, e),
                    {},
                    {
                        [t]: {
                            element: void 0,
                            panoramaElement: void 0,
                            consumers: 0,
                        },
                    },
                ),
            {},
        ),
    },
    lw = new Set(Object.values(Rf));
function uw(e) {
    return lw.has(e);
}
var dw = Ma({
        name: `zIndex`,
        initialState: cw,
        reducers: {
            registerZIndexPortal: {
                reducer: (e, t) => {
                    var { zIndex: n } = t.payload;
                    e.zIndexMap[n]
                        ? (e.zIndexMap[n].consumers += 1)
                        : (e.zIndexMap[n] = {
                              consumers: 1,
                              element: void 0,
                              panoramaElement: void 0,
                          });
                },
                prepare: z(),
            },
            unregisterZIndexPortal: {
                reducer: (e, t) => {
                    var { zIndex: n } = t.payload;
                    e.zIndexMap[n] &&
                        (--e.zIndexMap[n].consumers,
                        e.zIndexMap[n].consumers <= 0 &&
                            !uw(n) &&
                            delete e.zIndexMap[n]);
                },
                prepare: z(),
            },
            registerZIndexPortalElement: {
                reducer: (e, t) => {
                    var { zIndex: n, element: r, isPanorama: i } = t.payload;
                    e.zIndexMap[n]
                        ? i
                            ? (e.zIndexMap[n].panoramaElement = U(r))
                            : (e.zIndexMap[n].element = U(r))
                        : (e.zIndexMap[n] = {
                              consumers: 0,
                              element: i ? void 0 : U(r),
                              panoramaElement: i ? U(r) : void 0,
                          });
                },
                prepare: z(),
            },
            unregisterZIndexPortalElement: {
                reducer: (e, t) => {
                    var { zIndex: n } = t.payload;
                    e.zIndexMap[n] &&
                        (t.payload.isPanorama
                            ? (e.zIndexMap[n].panoramaElement = void 0)
                            : (e.zIndexMap[n].element = void 0));
                },
                prepare: z(),
            },
        },
    }),
    {
        registerZIndexPortal: fw,
        unregisterZIndexPortal: pw,
        registerZIndexPortalElement: mw,
        unregisterZIndexPortalElement: hw,
    } = dw.actions,
    gw = dw.reducer;
function _w(e) {
    var { zIndex: t, children: n } = e,
        r = tc() && t !== void 0 && t !== 0,
        i = Ss(),
        a = I();
    (0, j.useLayoutEffect)(
        () =>
            r
                ? (a(fw({ zIndex: t })),
                  () => {
                      a(pw({ zIndex: t }));
                  })
                : Bn,
        [a, t, r],
    );
    var o = L((e) => tw(e, t, i));
    return r ? (o ? (0, xe.createPortal)(n, o) : null) : n;
}
function vw() {
    return (
        (vw = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        vw.apply(null, arguments)
    );
}
function yw(e, t) {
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
function bw(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? yw(Object(n), !0).forEach(function (t) {
                  xw(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : yw(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function xw(e, t, n) {
    return (
        (t = Sw(t)) in e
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
function Sw(e) {
    var t = Cw(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Cw(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function ww(e) {
    var { cursor: t, cursorComp: n, cursorProps: r } = e;
    return (0, j.isValidElement)(t)
        ? (0, j.cloneElement)(t, r)
        : (0, j.createElement)(n, r);
}
function Tw(e) {
    var {
            coordinate: t,
            payload: n,
            index: r,
            offset: i,
            tooltipAxisBandSize: a,
            layout: o,
            cursor: s,
            tooltipEventType: c,
            chartName: l,
        } = e,
        u = t,
        d = n,
        f = r;
    if (!s || !u || (l !== `ScatterChart` && c !== `axis`)) return null;
    var p, m, h;
    if (l === `ScatterChart`) ((p = u), (m = xu), (h = Rf.cursorLine));
    else if (l === `BarChart`)
        ((p = Su(o, u, i, a)), (m = jd), (h = Rf.cursorRectangle));
    else if (o === `radial` && Vn(u)) {
        var { cx: g, cy: _, radius: v, startAngle: y, endAngle: b } = Kd(u);
        ((p = {
            cx: g,
            cy: _,
            startAngle: y,
            endAngle: b,
            innerRadius: v,
            outerRadius: v,
        }),
            (m = cf),
            (h = Rf.cursorLine));
    } else ((p = { points: lf(o, u, i) }), (m = uu), (h = Rf.cursorLine));
    var x = typeof s == `object` && `className` in s ? s.className : void 0,
        C = bw(
            bw(bw(bw({ stroke: `#ccc`, pointerEvents: `none` }, i), p), ke(s)),
            {},
            {
                payload: d,
                payloadIndex: f,
                className: S(`recharts-tooltip-cursor`, x),
            },
        );
    return j.createElement(
        _w,
        { zIndex: e.zIndex ?? h },
        j.createElement(ww, { cursor: s, cursorComp: m, cursorProps: C }),
    );
}
function Ew(e) {
    var t = OC(),
        n = Ys(),
        r = Qs(),
        i = RC();
    return t == null || n == null || r == null || i == null
        ? null
        : j.createElement(
              Tw,
              vw({}, e, {
                  offset: n,
                  layout: r,
                  tooltipAxisBandSize: t,
                  chartName: i,
              }),
          );
}
var Dw = (0, j.createContext)(null),
    Ow = () => (0, j.useContext)(Dw),
    kw = t(
        n((e, t) => {
            var n = Object.prototype.hasOwnProperty,
                r = `~`;
            function i() {}
            Object.create &&
                ((i.prototype = Object.create(null)),
                new i().__proto__ || (r = !1));
            function a(e, t, n) {
                ((this.fn = e), (this.context = t), (this.once = n || !1));
            }
            function o(e, t, n, i, o) {
                if (typeof n != `function`)
                    throw TypeError(`The listener must be a function`);
                var s = new a(n, i || e, o),
                    c = r ? r + t : t;
                return (
                    e._events[c]
                        ? e._events[c].fn
                            ? (e._events[c] = [e._events[c], s])
                            : e._events[c].push(s)
                        : ((e._events[c] = s), e._eventsCount++),
                    e
                );
            }
            function s(e, t) {
                --e._eventsCount === 0
                    ? (e._events = new i())
                    : delete e._events[t];
            }
            function c() {
                ((this._events = new i()), (this._eventsCount = 0));
            }
            ((c.prototype.eventNames = function () {
                var e = [],
                    t,
                    i;
                if (this._eventsCount === 0) return e;
                for (i in (t = this._events))
                    n.call(t, i) && e.push(r ? i.slice(1) : i);
                return Object.getOwnPropertySymbols
                    ? e.concat(Object.getOwnPropertySymbols(t))
                    : e;
            }),
                (c.prototype.listeners = function (e) {
                    var t = r ? r + e : e,
                        n = this._events[t];
                    if (!n) return [];
                    if (n.fn) return [n.fn];
                    for (var i = 0, a = n.length, o = Array(a); i < a; i++)
                        o[i] = n[i].fn;
                    return o;
                }),
                (c.prototype.listenerCount = function (e) {
                    var t = r ? r + e : e,
                        n = this._events[t];
                    return n ? (n.fn ? 1 : n.length) : 0;
                }),
                (c.prototype.emit = function (e, t, n, i, a, o) {
                    var s = r ? r + e : e;
                    if (!this._events[s]) return !1;
                    var c = this._events[s],
                        l = arguments.length,
                        u,
                        d;
                    if (c.fn) {
                        switch (
                            (c.once && this.removeListener(e, c.fn, void 0, !0),
                            l)
                        ) {
                            case 1:
                                return (c.fn.call(c.context), !0);
                            case 2:
                                return (c.fn.call(c.context, t), !0);
                            case 3:
                                return (c.fn.call(c.context, t, n), !0);
                            case 4:
                                return (c.fn.call(c.context, t, n, i), !0);
                            case 5:
                                return (c.fn.call(c.context, t, n, i, a), !0);
                            case 6:
                                return (
                                    c.fn.call(c.context, t, n, i, a, o), !0
                                );
                        }
                        for (d = 1, u = Array(l - 1); d < l; d++)
                            u[d - 1] = arguments[d];
                        c.fn.apply(c.context, u);
                    } else {
                        var f = c.length,
                            p;
                        for (d = 0; d < f; d++)
                            switch (
                                (c[d].once &&
                                    this.removeListener(e, c[d].fn, void 0, !0),
                                l)
                            ) {
                                case 1:
                                    c[d].fn.call(c[d].context);
                                    break;
                                case 2:
                                    c[d].fn.call(c[d].context, t);
                                    break;
                                case 3:
                                    c[d].fn.call(c[d].context, t, n);
                                    break;
                                case 4:
                                    c[d].fn.call(c[d].context, t, n, i);
                                    break;
                                default:
                                    if (!u)
                                        for (
                                            p = 1, u = Array(l - 1);
                                            p < l;
                                            p++
                                        )
                                            u[p - 1] = arguments[p];
                                    c[d].fn.apply(c[d].context, u);
                            }
                    }
                    return !0;
                }),
                (c.prototype.on = function (e, t, n) {
                    return o(this, e, t, n, !1);
                }),
                (c.prototype.once = function (e, t, n) {
                    return o(this, e, t, n, !0);
                }),
                (c.prototype.removeListener = function (e, t, n, i) {
                    var a = r ? r + e : e;
                    if (!this._events[a]) return this;
                    if (!t) return (s(this, a), this);
                    var o = this._events[a];
                    if (o.fn)
                        o.fn !== t ||
                            (i && !o.once) ||
                            (n && o.context !== n) ||
                            s(this, a);
                    else {
                        for (var c = 0, l = [], u = o.length; c < u; c++)
                            (o[c].fn !== t ||
                                (i && !o[c].once) ||
                                (n && o[c].context !== n)) &&
                                l.push(o[c]);
                        l.length
                            ? (this._events[a] = l.length === 1 ? l[0] : l)
                            : s(this, a);
                    }
                    return this;
                }),
                (c.prototype.removeAllListeners = function (e) {
                    var t;
                    return (
                        e
                            ? ((t = r ? r + e : e),
                              this._events[t] && s(this, t))
                            : ((this._events = new i()),
                              (this._eventsCount = 0)),
                        this
                    );
                }),
                (c.prototype.off = c.prototype.removeListener),
                (c.prototype.addListener = c.prototype.on),
                (c.prefixed = r),
                (c.EventEmitter = c),
                t !== void 0 && (t.exports = c));
        })(),
        1,
    ).default,
    Aw = new kw(),
    jw = `recharts.syncEvent.tooltip`,
    Mw = `recharts.syncEvent.brush`,
    Nw = (e, t) => {
        if (t && Array.isArray(e)) {
            var n = Number.parseInt(t, 10);
            if (!kn(n)) return e[n];
        }
    },
    Pw = Ma({
        name: `options`,
        initialState: {
            chartName: ``,
            tooltipPayloadSearcher: () => void 0,
            eventEmitter: void 0,
            defaultTooltipEventType: `axis`,
        },
        reducers: {
            createEventEmitter: (e) => {
                e.eventEmitter ??= Symbol(`rechartsEventEmitter`);
            },
        },
    }),
    Fw = Pw.reducer,
    { createEventEmitter: Iw } = Pw.actions;
function Lw(e) {
    return e.tooltip.syncInteraction;
}
var Rw = Ma({
        name: `chartData`,
        initialState: {
            chartData: void 0,
            computedData: void 0,
            dataStartIndex: 0,
            dataEndIndex: 0,
        },
        reducers: {
            setChartData(e, t) {
                ((e.chartData = U(t.payload)),
                    t.payload == null
                        ? ((e.dataStartIndex = 0), (e.dataEndIndex = 0))
                        : t.payload.length > 0 &&
                          e.dataEndIndex !== t.payload.length - 1 &&
                          (e.dataEndIndex = t.payload.length - 1));
            },
            setComputedData(e, t) {
                e.computedData = t.payload;
            },
            setDataStartEndIndexes(e, t) {
                var { startIndex: n, endIndex: r } = t.payload;
                (n != null && (e.dataStartIndex = n),
                    r != null && (e.dataEndIndex = r));
            },
        },
    }),
    {
        setChartData: zw,
        setDataStartEndIndexes: Bw,
        setComputedData: Vw,
    } = Rw.actions,
    Hw = Rw.reducer,
    Uw = [`x`, `y`];
function Ww(e, t) {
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
function Gw(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Ww(Object(n), !0).forEach(function (t) {
                  Kw(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Ww(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Kw(e, t, n) {
    return (
        (t = qw(t)) in e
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
function qw(e) {
    var t = Jw(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Jw(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Yw(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Xw(e, t);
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
function Xw(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function Zw() {
    var e = L(Pf),
        t = L(If),
        n = I(),
        r = L(Ff),
        i = L(lC),
        a = Qs(),
        o = qs(),
        s = L((e) => e.rootProps.className);
    (0, j.useEffect)(() => {
        if (e == null) return Bn;
        var s = (s, c, l) => {
            if (t !== l && e === s) {
                if (r === `index`) {
                    var u;
                    if (
                        o &&
                        c != null &&
                        (u = c.payload) != null &&
                        u.coordinate &&
                        c.payload.sourceViewBox
                    ) {
                        var d = c.payload.coordinate,
                            { x: f, y: p } = d,
                            m = Yw(d, Uw),
                            {
                                x: h,
                                y: g,
                                width: _,
                                height: v,
                            } = c.payload.sourceViewBox,
                            y = Gw(
                                Gw({}, m),
                                {},
                                {
                                    x: o.x + (_ ? (f - h) / _ : 0) * o.width,
                                    y: o.y + (v ? (p - g) / v : 0) * o.height,
                                },
                            );
                        n(
                            Gw(
                                Gw({}, c),
                                {},
                                {
                                    payload: Gw(
                                        Gw({}, c.payload),
                                        {},
                                        { coordinate: y },
                                    ),
                                },
                            ),
                        );
                    } else n(c);
                } else if (i != null) {
                    var b;
                    typeof r == `function`
                        ? (b =
                              i[
                                  r(i, {
                                      activeTooltipIndex:
                                          c.payload.index == null
                                              ? void 0
                                              : Number(c.payload.index),
                                      isTooltipActive: c.payload.active,
                                      activeIndex:
                                          c.payload.index == null
                                              ? void 0
                                              : Number(c.payload.index),
                                      activeLabel: c.payload.label,
                                      activeDataKey: c.payload.dataKey,
                                      activeCoordinate: c.payload.coordinate,
                                  })
                              ])
                        : r === `value` &&
                          (b = i.find(
                              (e) => String(e.value) === c.payload.label,
                          ));
                    var { coordinate: x } = c.payload;
                    if (
                        b == null ||
                        c.payload.active === !1 ||
                        x == null ||
                        o == null
                    )
                        n(
                            hS({
                                active: !1,
                                coordinate: void 0,
                                dataKey: void 0,
                                index: null,
                                label: void 0,
                                sourceViewBox: void 0,
                                graphicalItemId: void 0,
                            }),
                        );
                    else {
                        var { x: S, y: C } = x,
                            w = Math.min(S, o.x + o.width),
                            T = Math.min(C, o.y + o.height),
                            E = {
                                x: a === `horizontal` ? b.coordinate : w,
                                y: a === `horizontal` ? T : b.coordinate,
                            };
                        n(
                            hS({
                                active: c.payload.active,
                                coordinate: E,
                                dataKey: c.payload.dataKey,
                                index: String(b.index),
                                label: c.payload.label,
                                sourceViewBox: c.payload.sourceViewBox,
                                graphicalItemId: c.payload.graphicalItemId,
                            }),
                        );
                    }
                }
            }
        };
        return (
            Aw.on(jw, s),
            () => {
                Aw.off(jw, s);
            }
        );
    }, [s, n, t, e, r, i, a, o]);
}
function Qw() {
    var e = L(Pf),
        t = L(If),
        n = I();
    (0, j.useEffect)(() => {
        if (e == null) return Bn;
        var r = (r, i, a) => {
            t !== a && e === r && n(Bw(i));
        };
        return (
            Aw.on(Mw, r),
            () => {
                Aw.off(Mw, r);
            }
        );
    }, [n, t, e]);
}
function $w() {
    var e = I();
    ((0, j.useEffect)(() => {
        e(Iw());
    }, [e]),
        Zw(),
        Qw());
}
function eT(e, t, n, r, i, a) {
    var o = L((n) => GC(n, e, t)),
        s = L(_C),
        c = L(If),
        l = L(Pf),
        u = L(Ff),
        d = L(Lw)?.active,
        f = qs();
    (0, j.useEffect)(() => {
        if (!d && l != null && c != null) {
            var e = hS({
                active: a,
                coordinate: n,
                dataKey: o,
                index: i,
                label: typeof r == `number` ? String(r) : r,
                sourceViewBox: f,
                graphicalItemId: s,
            });
            Aw.emit(jw, l, e, c);
        }
    }, [d, n, o, s, i, r, c, l, u, a, f]);
}
function tT(e, t) {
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
function nT(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? tT(Object(n), !0).forEach(function (t) {
                  rT(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : tT(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function rT(e, t, n) {
    return (
        (t = iT(t)) in e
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
function iT(e) {
    var t = aT(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function aT(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function oT(e) {
    return e.dataKey;
}
function sT(e, t) {
    return j.isValidElement(e)
        ? j.cloneElement(e, t)
        : typeof e == `function`
          ? j.createElement(e, t)
          : j.createElement(Ml, t);
}
var cT = [],
    lT = {
        allowEscapeViewBox: { x: !1, y: !1 },
        animationDuration: 400,
        animationEasing: `ease`,
        axisId: 0,
        contentStyle: {},
        cursor: !0,
        filterNull: !0,
        includeHidden: !1,
        isAnimationActive: `auto`,
        itemSorter: `name`,
        itemStyle: {},
        labelStyle: {},
        offset: 10,
        reverseDirection: { x: !1, y: !1 },
        separator: ` : `,
        trigger: `hover`,
        useTranslate3d: !1,
        wrapperStyle: {},
    };
function uT(e) {
    var t = Xn(e, lT),
        {
            active: n,
            allowEscapeViewBox: r,
            animationDuration: i,
            animationEasing: a,
            content: o,
            filterNull: s,
            isAnimationActive: c,
            offset: l,
            payloadUniqBy: u,
            position: d,
            reverseDirection: f,
            useTranslate3d: p,
            wrapperStyle: m,
            cursor: h,
            shared: g,
            trigger: _,
            defaultIndex: v,
            portal: y,
            axisId: b,
        } = t,
        x = I(),
        S = typeof v == `number` ? String(v) : v;
    (0, j.useEffect)(() => {
        x(cS({ shared: g, trigger: _, axisId: b, active: n, defaultIndex: S }));
    }, [x, g, _, b, n, S]);
    var C = qs(),
        w = Yl(),
        T = eS(g),
        { activeIndex: E, isActive: D } = L((e) => ZC(e, T, _, S)) ?? {},
        O = L((e) => XC(e, T, _, S)),
        k = L((e) => YC(e, T, _, S)),
        ee = L((e) => JC(e, T, _, S)),
        te = O,
        ne = Ow(),
        A = n ?? D ?? !1,
        [re, ie] = br([te, A]),
        ae = T === `axis` ? k : void 0;
    eT(T, _, ee, ae, E, A);
    var oe = y ?? ne;
    if (oe == null || C == null || T == null) return null;
    var se = te ?? cT;
    (A || (se = cT),
        s &&
            se.length &&
            (se = Zn(
                se.filter(
                    (e) =>
                        e.value != null && (e.hide !== !0 || t.includeHidden),
                ),
                u,
                oT,
            )));
    var ce = se.length > 0,
        le = nT(
            nT({}, t),
            {},
            {
                payload: se,
                label: ae,
                active: A,
                activeIndex: E,
                coordinate: ee,
                accessibilityLayer: w,
            },
        ),
        ue = j.createElement(
            Jl,
            {
                allowEscapeViewBox: r,
                animationDuration: i,
                animationEasing: a,
                isAnimationActive: c,
                active: A,
                coordinate: ee,
                hasPayload: ce,
                offset: l,
                position: d,
                reverseDirection: f,
                useTranslate3d: p,
                viewBox: C,
                wrapperStyle: m,
                lastBoundingBox: re,
                innerRef: ie,
                hasPortalFromProps: !!y,
            },
            sT(o, le),
        );
    return j.createElement(
        j.Fragment,
        null,
        (0, xe.createPortal)(ue, oe),
        A &&
            j.createElement(Ew, {
                cursor: h,
                tooltipEventType: T,
                coordinate: ee,
                payload: se,
                index: E,
            }),
    );
}
function dT(e, t, n) {
    return (
        (t = fT(t)) in e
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
function fT(e) {
    var t = pT(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function pT(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var mT = class {
    constructor(e) {
        (dT(this, `cache`, new Map()), (this.maxSize = e));
    }
    get(e) {
        var t = this.cache.get(e);
        return (
            t !== void 0 && (this.cache.delete(e), this.cache.set(e, t)), t
        );
    }
    set(e, t) {
        if (this.cache.has(e)) this.cache.delete(e);
        else if (this.cache.size >= this.maxSize) {
            var n = this.cache.keys().next().value;
            n != null && this.cache.delete(n);
        }
        this.cache.set(e, t);
    }
    clear() {
        this.cache.clear();
    }
    size() {
        return this.cache.size;
    }
};
function hT(e, t) {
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
function gT(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? hT(Object(n), !0).forEach(function (t) {
                  _T(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : hT(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function _T(e, t, n) {
    return (
        (t = vT(t)) in e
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
function vT(e) {
    var t = yT(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function yT(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var bT = gT({}, { cacheSize: 2e3, enableCache: !0 }),
    xT = new mT(bT.cacheSize),
    ST = {
        position: `absolute`,
        top: `-20000px`,
        left: 0,
        padding: 0,
        margin: 0,
        border: `none`,
        whiteSpace: `pre`,
    },
    CT = `recharts_measurement_span`;
function wT(e, t) {
    return `${e}|${t.fontSize || ``}|${t.fontFamily || ``}|${t.fontWeight || ``}|${t.fontStyle || ``}|${t.letterSpacing || ``}|${t.textTransform || ``}`;
}
var TT = (e, t) => {
        try {
            var n = document.getElementById(CT);
            (n ||
                ((n = document.createElement(`span`)),
                n.setAttribute(`id`, CT),
                n.setAttribute(`aria-hidden`, `true`),
                document.body.appendChild(n)),
                Object.assign(n.style, ST, t),
                (n.textContent = `${e}`));
            var r = n.getBoundingClientRect();
            return { width: r.width, height: r.height };
        } catch {
            return { width: 0, height: 0 };
        }
    },
    ET = function (e) {
        var t =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        if (e == null || zl.isSsr) return { width: 0, height: 0 };
        if (!bT.enableCache) return TT(e, t);
        var n = wT(e, t),
            r = xT.get(n);
        if (r) return r;
        var i = TT(e, t);
        return (xT.set(n, i), i);
    },
    DT;
function OT(e, t, n) {
    return (
        (t = kT(t)) in e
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
function kT(e) {
    var t = AT(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function AT(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var jT = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
    MT = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
    NT = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/,
    PT = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
    FT = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1,
    },
    IT = [`cm`, `mm`, `pt`, `pc`, `in`, `Q`, `px`];
function LT(e) {
    return IT.includes(e);
}
var RT = `NaN`;
function zT(e, t) {
    return e * FT[t];
}
var BT = class e {
    static parse(t) {
        var [, n, r] = PT.exec(t) ?? [];
        return n == null ? e.NaN : new e(parseFloat(n), r ?? ``);
    }
    constructor(e, t) {
        ((this.num = e),
            (this.unit = t),
            (this.num = e),
            (this.unit = t),
            kn(e) && (this.unit = ``),
            t !== `` && !NT.test(t) && ((this.num = NaN), (this.unit = ``)),
            LT(t) && ((this.num = zT(e, t)), (this.unit = `px`)));
    }
    add(t) {
        return this.unit === t.unit
            ? new e(this.num + t.num, this.unit)
            : new e(NaN, ``);
    }
    subtract(t) {
        return this.unit === t.unit
            ? new e(this.num - t.num, this.unit)
            : new e(NaN, ``);
    }
    multiply(t) {
        return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
            ? new e(NaN, ``)
            : new e(this.num * t.num, this.unit || t.unit);
    }
    divide(t) {
        return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
            ? new e(NaN, ``)
            : new e(this.num / t.num, this.unit || t.unit);
    }
    toString() {
        return `${this.num}${this.unit}`;
    }
    isNaN() {
        return kn(this.num);
    }
};
((DT = BT), OT(BT, `NaN`, new DT(NaN, ``)));
function VT(e) {
    if (e == null || e.includes(RT)) return RT;
    for (var t = e; t.includes(`*`) || t.includes(`/`);) {
        var [, n, r, i] = jT.exec(t) ?? [],
            a = BT.parse(n ?? ``),
            o = BT.parse(i ?? ``),
            s = r === `*` ? a.multiply(o) : a.divide(o);
        if (s.isNaN()) return RT;
        t = t.replace(jT, s.toString());
    }
    for (; t.includes(`+`) || /.-\d+(?:\.\d+)?/.test(t);) {
        var [, c, l, u] = MT.exec(t) ?? [],
            d = BT.parse(c ?? ``),
            f = BT.parse(u ?? ``),
            p = l === `+` ? d.add(f) : d.subtract(f);
        if (p.isNaN()) return RT;
        t = t.replace(MT, p.toString());
    }
    return t;
}
var HT = /\(([^()]*)\)/;
function UT(e) {
    for (var t = e, n; (n = HT.exec(t)) != null;) {
        var [, r] = n;
        t = t.replace(HT, VT(r));
    }
    return t;
}
function WT(e) {
    var t = e.replace(/\s+/g, ``);
    return ((t = UT(t)), (t = VT(t)), t);
}
function GT(e) {
    try {
        return WT(e);
    } catch {
        return RT;
    }
}
function KT(e) {
    var t = GT(e.slice(5, -1));
    return t === RT ? `` : t;
}
var qT = [
        `x`,
        `y`,
        `lineHeight`,
        `capHeight`,
        `fill`,
        `scaleToFit`,
        `textAnchor`,
        `verticalAnchor`,
    ],
    JT = [`dx`, `dy`, `angle`, `className`, `breakAll`];
function YT() {
    return (
        (YT = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        YT.apply(null, arguments)
    );
}
function XT(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = ZT(e, t);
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
function ZT(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var QT = /[ \f\n\r\t\v\u2028\u2029]+/,
    $T = (e) => {
        var { children: t, breakAll: n, style: r } = e;
        try {
            var i = [];
            return (
                F(t) ||
                    (i = n ? t.toString().split(``) : t.toString().split(QT)),
                {
                    wordsWithComputedWidth: i.map((e) => ({
                        word: e,
                        width: ET(e, r).width,
                    })),
                    spaceWidth: n ? 0 : ET(`\xA0`, r).width,
                }
            );
        } catch {
            return null;
        }
    };
function eE(e) {
    return e === `start` || e === `middle` || e === `end` || e === `inherit`;
}
function tE(e) {
    return (
        F(e) ||
        typeof e == `string` ||
        typeof e == `number` ||
        typeof e == `boolean`
    );
}
var nE = (e, t, n, r) =>
        e.reduce((e, i) => {
            var { word: a, width: o } = i,
                s = e[e.length - 1];
            if (
                s &&
                o != null &&
                (t == null || r || s.width + o + n < Number(t))
            )
                (s.words.push(a), (s.width += o + n));
            else {
                var c = { words: [a], width: o };
                e.push(c);
            }
            return e;
        }, []),
    rE = (e) => e.reduce((e, t) => (e.width > t.width ? e : t)),
    iE = `…`,
    aE = (e, t, n, r, i, a, o, s) => {
        var c = $T({ breakAll: n, style: r, children: e.slice(0, t) + iE });
        if (!c) return [!1, []];
        var l = nE(c.wordsWithComputedWidth, a, o, s);
        return [l.length > i || rE(l).width > Number(a), l];
    },
    oE = (e, t, n, r, i) => {
        var { maxLines: a, children: o, style: s, breakAll: c } = e,
            l = P(a),
            u = String(o),
            d = nE(t, r, n, i);
        if (!l || i || !(d.length > a || rE(d).width > Number(r))) return d;
        for (
            var f = 0, p = u.length - 1, m = 0, h;
            f <= p && m <= u.length - 1;
        ) {
            var g = Math.floor((f + p) / 2),
                [_, v] = aE(u, g - 1, c, s, a, r, n, i),
                [y] = aE(u, g, c, s, a, r, n, i);
            if ((!_ && !y && (f = g + 1), _ && y && (p = g - 1), !_ && y)) {
                h = v;
                break;
            }
            m++;
        }
        return h || d;
    },
    sE = (e) => [{ words: F(e) ? [] : e.toString().split(QT), width: void 0 }],
    cE = (e) => {
        var {
            width: t,
            scaleToFit: n,
            children: r,
            style: i,
            breakAll: a,
            maxLines: o,
        } = e;
        if ((t || n) && !zl.isSsr) {
            var s,
                c,
                l = $T({ breakAll: a, children: r, style: i });
            if (l) {
                var { wordsWithComputedWidth: u, spaceWidth: d } = l;
                ((s = u), (c = d));
            } else return sE(r);
            return oE(
                { breakAll: a, children: r, maxLines: o, style: i },
                s,
                c,
                t,
                !!n,
            );
        }
        return sE(r);
    },
    lE = `#808080`,
    uE = {
        angle: 0,
        breakAll: !1,
        capHeight: `0.71em`,
        fill: lE,
        lineHeight: `1em`,
        scaleToFit: !1,
        textAnchor: `start`,
        verticalAnchor: `end`,
        x: 0,
        y: 0,
    },
    dE = (0, j.forwardRef)((e, t) => {
        var n = Xn(e, uE),
            {
                x: r,
                y: i,
                lineHeight: a,
                capHeight: o,
                fill: s,
                scaleToFit: c,
                textAnchor: l,
                verticalAnchor: u,
            } = n,
            d = XT(n, qT),
            f = (0, j.useMemo)(
                () =>
                    cE({
                        breakAll: d.breakAll,
                        children: d.children,
                        maxLines: d.maxLines,
                        scaleToFit: c,
                        style: d.style,
                        width: d.width,
                    }),
                [d.breakAll, d.children, d.maxLines, c, d.style, d.width],
            ),
            { dx: p, dy: m, angle: h, className: g, breakAll: _ } = d,
            v = XT(d, JT);
        if (!jn(r) || !jn(i) || f.length === 0) return null;
        var y = Number(r) + (P(p) ? p : 0),
            b = Number(i) + (P(m) ? m : 0);
        if (!B(y) || !B(b)) return null;
        var x;
        switch (u) {
            case `start`:
                x = KT(`calc(${o})`);
                break;
            case `middle`:
                x = KT(`calc(${(f.length - 1) / 2} * -${a} + (${o} / 2))`);
                break;
            default:
                x = KT(`calc(${f.length - 1} * -${a})`);
        }
        var C = [],
            w = f[0];
        if (c && w != null) {
            var T = w.width,
                { width: E } = d;
            C.push(`scale(${P(E) && P(T) ? E / T : 1})`);
        }
        return (
            h && C.push(`rotate(${h}, ${y}, ${b})`),
            C.length && (v.transform = C.join(` `)),
            j.createElement(
                `text`,
                YT({}, Ae(v), {
                    ref: t,
                    x: y,
                    y: b,
                    className: S(`recharts-text`, g),
                    textAnchor: l,
                    fill: s.includes(`url`) ? lE : s,
                }),
                f.map((e, t) => {
                    var n = e.words.join(_ ? `` : ` `);
                    return j.createElement(
                        `tspan`,
                        { x: y, dy: t === 0 ? x : a, key: `${n}-${t}` },
                        n,
                    );
                }),
            )
        );
    });
dE.displayName = `Text`;
function fE(e, t) {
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
function pE(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? fE(Object(n), !0).forEach(function (t) {
                  mE(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : fE(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function mE(e, t, n) {
    return (
        (t = hE(t)) in e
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
function hE(e) {
    var t = gE(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function gE(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var _E = (e) => {
        var {
                viewBox: t,
                position: n,
                offset: r = 0,
                parentViewBox: i,
                clamp: a,
            } = e,
            { x: o, y: s, height: c, upperWidth: l, lowerWidth: u } = Ks(t),
            d = o,
            f = o + (l - u) / 2,
            p = (d + f) / 2,
            m = (l + u) / 2,
            h = d + l / 2,
            g = c >= 0 ? 1 : -1,
            _ = g * r,
            v = g > 0 ? `end` : `start`,
            y = g > 0 ? `start` : `end`,
            b = l >= 0 ? 1 : -1,
            x = b * r,
            S = b > 0 ? `end` : `start`,
            C = b > 0 ? `start` : `end`,
            w = i;
        if (n === `top`) {
            var T = {
                x: d + l / 2,
                y: s - _,
                horizontalAnchor: `middle`,
                verticalAnchor: v,
            };
            return (
                a && w && ((T.height = Math.max(s - w.y, 0)), (T.width = l)), T
            );
        }
        if (n === `bottom`) {
            var E = {
                x: f + u / 2,
                y: s + c + _,
                horizontalAnchor: `middle`,
                verticalAnchor: y,
            };
            return (
                a &&
                    w &&
                    ((E.height = Math.max(w.y + w.height - (s + c), 0)),
                    (E.width = u)),
                E
            );
        }
        if (n === `left`) {
            var D = {
                x: p - x,
                y: s + c / 2,
                horizontalAnchor: S,
                verticalAnchor: `middle`,
            };
            return (
                a && w && ((D.width = Math.max(D.x - w.x, 0)), (D.height = c)),
                D
            );
        }
        if (n === `right`) {
            var O = {
                x: p + m + x,
                y: s + c / 2,
                horizontalAnchor: C,
                verticalAnchor: `middle`,
            };
            return (
                a &&
                    w &&
                    ((O.width = Math.max(w.x + w.width - O.x, 0)),
                    (O.height = c)),
                O
            );
        }
        var k = a && w ? { width: m, height: c } : {};
        return n === `insideLeft`
            ? pE(
                  {
                      x: p + x,
                      y: s + c / 2,
                      horizontalAnchor: C,
                      verticalAnchor: `middle`,
                  },
                  k,
              )
            : n === `insideRight`
              ? pE(
                    {
                        x: p + m - x,
                        y: s + c / 2,
                        horizontalAnchor: S,
                        verticalAnchor: `middle`,
                    },
                    k,
                )
              : n === `insideTop`
                ? pE(
                      {
                          x: d + l / 2,
                          y: s + _,
                          horizontalAnchor: `middle`,
                          verticalAnchor: y,
                      },
                      k,
                  )
                : n === `insideBottom`
                  ? pE(
                        {
                            x: f + u / 2,
                            y: s + c - _,
                            horizontalAnchor: `middle`,
                            verticalAnchor: v,
                        },
                        k,
                    )
                  : n === `insideTopLeft`
                    ? pE(
                          {
                              x: d + x,
                              y: s + _,
                              horizontalAnchor: C,
                              verticalAnchor: y,
                          },
                          k,
                      )
                    : n === `insideTopRight`
                      ? pE(
                            {
                                x: d + l - x,
                                y: s + _,
                                horizontalAnchor: S,
                                verticalAnchor: y,
                            },
                            k,
                        )
                      : n === `insideBottomLeft`
                        ? pE(
                              {
                                  x: f + x,
                                  y: s + c - _,
                                  horizontalAnchor: C,
                                  verticalAnchor: v,
                              },
                              k,
                          )
                        : n === `insideBottomRight`
                          ? pE(
                                {
                                    x: f + u - x,
                                    y: s + c - _,
                                    horizontalAnchor: S,
                                    verticalAnchor: v,
                                },
                                k,
                            )
                          : n &&
                              typeof n == `object` &&
                              (P(n.x) || An(n.x)) &&
                              (P(n.y) || An(n.y))
                            ? pE(
                                  {
                                      x: o + Pn(n.x, m),
                                      y: s + Pn(n.y, c),
                                      horizontalAnchor: `end`,
                                      verticalAnchor: `end`,
                                  },
                                  k,
                              )
                            : pE(
                                  {
                                      x: h,
                                      y: s + c / 2,
                                      horizontalAnchor: `middle`,
                                      verticalAnchor: `middle`,
                                  },
                                  k,
                              );
    },
    vE = [`labelRef`],
    yE = [`content`];
function bE(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = xE(e, t);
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
function xE(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function SE(e, t) {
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
function CE(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? SE(Object(n), !0).forEach(function (t) {
                  wE(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : SE(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function wE(e, t, n) {
    return (
        (t = TE(t)) in e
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
function TE(e) {
    var t = EE(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function EE(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function DE() {
    return (
        (DE = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        DE.apply(null, arguments)
    );
}
var OE = (0, j.createContext)(null),
    kE = (e) => {
        var {
                x: t,
                y: n,
                upperWidth: r,
                lowerWidth: i,
                width: a,
                height: o,
                children: s,
            } = e,
            c = (0, j.useMemo)(
                () => ({
                    x: t,
                    y: n,
                    upperWidth: r,
                    lowerWidth: i,
                    width: a,
                    height: o,
                }),
                [t, n, r, i, a, o],
            );
        return j.createElement(OE.Provider, { value: c }, s);
    },
    AE = () => {
        var e = (0, j.useContext)(OE),
            t = qs();
        return e || (t ? Ks(t) : void 0);
    },
    jE = (0, j.createContext)(null),
    ME = () => {
        var e = (0, j.useContext)(jE),
            t = L(ip);
        return e || t;
    },
    NE = (e) => {
        var { value: t, formatter: n } = e,
            r = F(e.children) ? t : e.children;
        return typeof n == `function` ? n(r) : r;
    },
    PE = (e) => e != null && typeof e == `function`,
    FE = (e, t) => On(t - e) * Math.min(Math.abs(t - e), 360),
    IE = (e, t, n, r, i) => {
        var { offset: a, className: o } = e,
            {
                cx: s,
                cy: c,
                innerRadius: l,
                outerRadius: u,
                startAngle: d,
                endAngle: f,
                clockWise: p,
            } = i,
            m = (l + u) / 2,
            h = FE(d, f),
            g = h >= 0 ? 1 : -1,
            _,
            v;
        switch (t) {
            case `insideStart`:
                ((_ = d + g * a), (v = p));
                break;
            case `insideEnd`:
                ((_ = f - g * a), (v = !p));
                break;
            case `end`:
                ((_ = f + g * a), (v = p));
                break;
            default:
                throw Error(`Unsupported position ${t}`);
        }
        v = h <= 0 ? v : !v;
        var y = zd(s, c, m, _),
            b = zd(s, c, m, _ + (v ? 1 : -1) * 359),
            x = `M${y.x},${y.y}
    A${m},${m},0,1,${+!v},
    ${b.x},${b.y}`,
            C = F(e.id) ? Nn(`recharts-radial-line-`) : e.id;
        return j.createElement(
            `text`,
            DE({}, r, {
                dominantBaseline: `central`,
                className: S(`recharts-radial-bar-label`, o),
            }),
            j.createElement(
                `defs`,
                null,
                j.createElement(`path`, { id: C, d: x }),
            ),
            j.createElement(`textPath`, { xlinkHref: `#${C}` }, n),
        );
    },
    LE = (e, t, n) => {
        var {
                cx: r,
                cy: i,
                innerRadius: a,
                outerRadius: o,
                startAngle: s,
                endAngle: c,
            } = e,
            l = (s + c) / 2;
        if (n === `outside`) {
            var { x: u, y: d } = zd(r, i, o + t, l);
            return {
                x: u,
                y: d,
                textAnchor: u >= r ? `start` : `end`,
                verticalAnchor: `middle`,
            };
        }
        if (n === `center`)
            return {
                x: r,
                y: i,
                textAnchor: `middle`,
                verticalAnchor: `middle`,
            };
        if (n === `centerTop`)
            return {
                x: r,
                y: i,
                textAnchor: `middle`,
                verticalAnchor: `start`,
            };
        if (n === `centerBottom`)
            return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `end` };
        var { x: f, y: p } = zd(r, i, (a + o) / 2, l);
        return { x: f, y: p, textAnchor: `middle`, verticalAnchor: `middle` };
    },
    RE = (e) => e != null && `cx` in e && P(e.cx),
    zE = {
        angle: 0,
        offset: 5,
        zIndex: Rf.label,
        position: `middle`,
        textBreakAll: !1,
    };
function BE(e) {
    if (!RE(e)) return e;
    var { cx: t, cy: n, outerRadius: r } = e,
        i = r * 2;
    return {
        x: t - r,
        y: n - r,
        width: i,
        upperWidth: i,
        lowerWidth: i,
        height: i,
    };
}
function VE(e) {
    var t = Xn(e, zE),
        {
            viewBox: n,
            parentViewBox: r,
            position: i,
            value: a,
            children: o,
            content: s,
            className: c = ``,
            textBreakAll: l,
            labelRef: u,
        } = t,
        d = ME(),
        f = AE(),
        p = n == null ? (i === `center` ? f : (d ?? f)) : RE(n) ? n : Ks(n),
        m,
        h,
        g = BE(p);
    if (
        !p ||
        (F(a) && F(o) && !(0, j.isValidElement)(s) && typeof s != `function`)
    )
        return null;
    var _ = CE(CE({}, t), {}, { viewBox: p });
    if ((0, j.isValidElement)(s)) {
        var { labelRef: v } = _,
            y = bE(_, vE);
        return (0, j.cloneElement)(s, y);
    }
    if (typeof s == `function`) {
        var { content: b } = _,
            x = bE(_, yE);
        if (((m = (0, j.createElement)(s, x)), (0, j.isValidElement)(m)))
            return m;
    } else m = NE(t);
    var C = Ae(t);
    if (RE(p)) {
        if (i === `insideStart` || i === `insideEnd` || i === `end`)
            return IE(t, i, m, C, p);
        h = LE(p, t.offset, t.position);
    } else {
        if (!g) return null;
        var w = _E({
            viewBox: g,
            position: i,
            offset: t.offset,
            parentViewBox: RE(r) ? void 0 : r,
            clamp: !0,
        });
        h = CE(
            CE(
                {
                    x: w.x,
                    y: w.y,
                    textAnchor: w.horizontalAnchor,
                    verticalAnchor: w.verticalAnchor,
                },
                w.width === void 0 ? {} : { width: w.width },
            ),
            w.height === void 0 ? {} : { height: w.height },
        );
    }
    return j.createElement(
        _w,
        { zIndex: t.zIndex },
        j.createElement(
            dE,
            DE({ ref: u, className: S(`recharts-label`, c) }, C, h, {
                textAnchor: eE(C.textAnchor) ? C.textAnchor : h.textAnchor,
                breakAll: l,
            }),
            m,
        ),
    );
}
VE.displayName = `Label`;
var HE = (e, t, n) => {
    if (!e) return null;
    var r = { viewBox: t, labelRef: n };
    return e === !0
        ? j.createElement(VE, DE({ key: `label-implicit` }, r))
        : jn(e)
          ? j.createElement(VE, DE({ key: `label-implicit`, value: e }, r))
          : (0, j.isValidElement)(e)
            ? e.type === VE
                ? (0, j.cloneElement)(e, CE({ key: `label-implicit` }, r))
                : j.createElement(
                      VE,
                      DE({ key: `label-implicit`, content: e }, r),
                  )
            : PE(e)
              ? j.createElement(
                    VE,
                    DE({ key: `label-implicit`, content: e }, r),
                )
              : e && typeof e == `object`
                ? j.createElement(VE, DE({}, e, { key: `label-implicit` }, r))
                : null;
};
function UE(e) {
    var { label: t, labelRef: n } = e;
    return HE(t, AE(), n) || null;
}
var WE = [`valueAccessor`],
    GE = [`dataKey`, `clockWise`, `id`, `textBreakAll`, `zIndex`];
function KE() {
    return (
        (KE = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        KE.apply(null, arguments)
    );
}
function qE(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = JE(e, t);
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
function JE(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var YE = (e) => {
        var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
        if (tE(t)) return t;
    },
    XE = (0, j.createContext)(void 0),
    ZE = XE.Provider,
    QE = (0, j.createContext)(void 0);
QE.Provider;
function $E() {
    return (0, j.useContext)(XE);
}
function eD() {
    return (0, j.useContext)(QE);
}
function tD(e) {
    var { valueAccessor: t = YE } = e,
        n = qE(e, WE),
        { dataKey: r, clockWise: i, id: a, textBreakAll: o, zIndex: s } = n,
        c = qE(n, GE),
        l = $E(),
        u = eD(),
        d = l || u;
    return !d || !d.length
        ? null
        : j.createElement(
              _w,
              { zIndex: s ?? Rf.label },
              j.createElement(
                  Ve,
                  { className: `recharts-label-list` },
                  d.map((e, i) => {
                      var s = F(r) ? t(e, i) : Po(e.payload, r),
                          l = F(a) ? {} : { id: `${a}-${i}` };
                      return j.createElement(
                          VE,
                          KE({ key: `label-${i}` }, Ae(e), c, l, {
                              fill: n.fill ?? e.fill,
                              parentViewBox: e.parentViewBox,
                              value: s,
                              textBreakAll: o,
                              viewBox: e.viewBox,
                              index: i,
                              zIndex: 0,
                          }),
                      );
                  }),
              ),
          );
}
tD.displayName = `LabelList`;
function nD(e) {
    var { label: t } = e;
    return t
        ? t === !0
            ? j.createElement(tD, { key: `labelList-implicit` })
            : j.isValidElement(t) || PE(t)
              ? j.createElement(tD, { key: `labelList-implicit`, content: t })
              : typeof t == `object`
                ? j.createElement(
                      tD,
                      KE({ key: `labelList-implicit` }, t, {
                          type: String(t.type),
                      }),
                  )
                : null
        : null;
}
var rD = Ma({
        name: `polarAxis`,
        initialState: { radiusAxis: {}, angleAxis: {} },
        reducers: {
            addRadiusAxis(e, t) {
                e.radiusAxis[t.payload.id] = U(t.payload);
            },
            removeRadiusAxis(e, t) {
                delete e.radiusAxis[t.payload.id];
            },
            addAngleAxis(e, t) {
                e.angleAxis[t.payload.id] = U(t.payload);
            },
            removeAngleAxis(e, t) {
                delete e.angleAxis[t.payload.id];
            },
        },
    }),
    {
        addRadiusAxis: iD,
        removeRadiusAxis: aD,
        addAngleAxis: oD,
        removeAngleAxis: sD,
    } = rD.actions,
    cD = rD.reducer;
function lD(e) {
    return e &&
        typeof e == `object` &&
        `className` in e &&
        typeof e.className == `string`
        ? e.className
        : ``;
}
var uD = n((e) => {
        var t = 60103,
            n = 60106,
            r = 60107,
            i = 60108,
            a = 60114,
            o = 60109,
            s = 60110,
            c = 60112,
            l = 60113,
            u = 60120,
            d = 60115,
            f = 60116;
        if (typeof Symbol == `function` && Symbol.for) {
            var p = Symbol.for;
            ((t = p(`react.element`)),
                (n = p(`react.portal`)),
                (r = p(`react.fragment`)),
                (i = p(`react.strict_mode`)),
                (a = p(`react.profiler`)),
                (o = p(`react.provider`)),
                (s = p(`react.context`)),
                (c = p(`react.forward_ref`)),
                (l = p(`react.suspense`)),
                (u = p(`react.suspense_list`)),
                (d = p(`react.memo`)),
                (f = p(`react.lazy`)),
                p(`react.block`),
                p(`react.server.block`),
                p(`react.fundamental`),
                p(`react.debug_trace_mode`),
                p(`react.legacy_hidden`));
        }
        function m(e) {
            if (typeof e == `object` && e) {
                var p = e.$$typeof;
                switch (p) {
                    case t:
                        switch (((e = e.type), e)) {
                            case r:
                            case a:
                            case i:
                            case l:
                            case u:
                                return e;
                            default:
                                switch (((e &&= e.$$typeof), e)) {
                                    case s:
                                    case c:
                                    case f:
                                    case d:
                                    case o:
                                        return e;
                                    default:
                                        return p;
                                }
                        }
                    case n:
                        return p;
                }
            }
        }
        e.isFragment = function (e) {
            return m(e) === r;
        };
    }),
    dD = n((e, t) => {
        t.exports = uD();
    })(),
    fD = (e) =>
        typeof e == `string`
            ? e
            : e
              ? e.displayName || e.name || `Component`
              : ``,
    pD = null,
    mD = null,
    hD = (e) => {
        if (e === pD && Array.isArray(mD)) return mD;
        var t = [];
        return (
            j.Children.forEach(e, (e) => {
                F(e) ||
                    ((0, dD.isFragment)(e)
                        ? (t = t.concat(hD(e.props.children)))
                        : t.push(e));
            }),
            (mD = t),
            (pD = e),
            t
        );
    };
function gD(e, t) {
    var n = [],
        r = [];
    return (
        (r = Array.isArray(t) ? t.map((e) => fD(e)) : [fD(t)]),
        hD(e).forEach((e) => {
            var t = d(e, `type.displayName`) || d(e, `type.name`);
            t && r.indexOf(t) !== -1 && n.push(e);
        }),
        n
    );
}
var _D = (e) =>
    e && typeof e == `object` && `clipDot` in e ? !!e.clipDot : !0;
function vD(e) {
    var { tooltipEntrySettings: t } = e,
        n = I(),
        r = Ss(),
        i = (0, j.useRef)(null);
    return (
        (0, j.useLayoutEffect)(() => {
            r ||
                (i.current === null
                    ? n(aS(t))
                    : i.current !== t && n(oS({ prev: i.current, next: t })),
                (i.current = t));
        }, [t, n, r]),
        (0, j.useLayoutEffect)(
            () => () => {
                i.current &&= (n(sS(i.current)), null);
            },
            [n],
        ),
        null
    );
}
function yD(e) {
    var { legendPayload: t } = e,
        n = I(),
        r = Ss(),
        i = (0, j.useRef)(null);
    return (
        (0, j.useLayoutEffect)(() => {
            r ||
                (i.current === null
                    ? n(tl(t))
                    : i.current !== t && n(nl({ prev: i.current, next: t })),
                (i.current = t));
        }, [n, r, t]),
        (0, j.useLayoutEffect)(
            () => () => {
                i.current &&= (n(rl(i.current)), null);
            },
            [n],
        ),
        null
    );
}
var bD =
    j.useId ??
    (() => {
        var [e] = j.useState(() => Nn(`uid-`));
        return e;
    });
function xD(e, t) {
    var n = bD();
    return t || (e ? `${e}-${n}` : n);
}
var SD = (0, j.createContext)(void 0),
    CD = (e) => {
        var { id: t, type: n, children: r } = e,
            i = xD(`recharts-${n}`, t);
        return j.createElement(SD.Provider, { value: i }, r(i));
    },
    wD = Ma({
        name: `graphicalItems`,
        initialState: { cartesianItems: [], polarItems: [] },
        reducers: {
            addCartesianGraphicalItem: {
                reducer(e, t) {
                    e.cartesianItems.push(U(t.payload));
                },
                prepare: z(),
            },
            replaceCartesianGraphicalItem: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload,
                        i = ia(e).cartesianItems.indexOf(U(n));
                    i > -1 && (e.cartesianItems[i] = U(r));
                },
                prepare: z(),
            },
            removeCartesianGraphicalItem: {
                reducer(e, t) {
                    var n = ia(e).cartesianItems.indexOf(U(t.payload));
                    n > -1 && e.cartesianItems.splice(n, 1);
                },
                prepare: z(),
            },
            addPolarGraphicalItem: {
                reducer(e, t) {
                    e.polarItems.push(U(t.payload));
                },
                prepare: z(),
            },
            removePolarGraphicalItem: {
                reducer(e, t) {
                    var n = ia(e).polarItems.indexOf(U(t.payload));
                    n > -1 && e.polarItems.splice(n, 1);
                },
                prepare: z(),
            },
            replacePolarGraphicalItem: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload,
                        i = ia(e).polarItems.indexOf(U(n));
                    i > -1 && (e.polarItems[i] = U(r));
                },
                prepare: z(),
            },
        },
    }),
    {
        addCartesianGraphicalItem: TD,
        replaceCartesianGraphicalItem: ED,
        removeCartesianGraphicalItem: DD,
        addPolarGraphicalItem: OD,
        removePolarGraphicalItem: kD,
        replacePolarGraphicalItem: AD,
    } = wD.actions,
    jD = wD.reducer,
    MD = (0, j.memo)((e) => {
        var t = I(),
            n = (0, j.useRef)(null);
        return (
            (0, j.useLayoutEffect)(() => {
                (n.current === null
                    ? t(TD(e))
                    : n.current !== e && t(ED({ prev: n.current, next: e })),
                    (n.current = e));
            }, [t, e]),
            (0, j.useLayoutEffect)(
                () => () => {
                    n.current &&= (t(DD(n.current)), null);
                },
                [t],
            ),
            null
        );
    });
function ND(e, t) {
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
function PD(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? ND(Object(n), !0).forEach(function (t) {
                  FD(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : ND(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function FD(e, t, n) {
    return (
        (t = ID(t)) in e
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
function ID(e) {
    var t = LD(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function LD(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var RD = Ma({
        name: `cartesianAxis`,
        initialState: { xAxis: {}, yAxis: {}, zAxis: {} },
        reducers: {
            addXAxis: {
                reducer(e, t) {
                    e.xAxis[t.payload.id] = U(t.payload);
                },
                prepare: z(),
            },
            replaceXAxis: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload;
                    e.xAxis[n.id] !== void 0 &&
                        (n.id !== r.id && delete e.xAxis[n.id],
                        (e.xAxis[r.id] = U(r)));
                },
                prepare: z(),
            },
            removeXAxis: {
                reducer(e, t) {
                    delete e.xAxis[t.payload.id];
                },
                prepare: z(),
            },
            addYAxis: {
                reducer(e, t) {
                    e.yAxis[t.payload.id] = U(t.payload);
                },
                prepare: z(),
            },
            replaceYAxis: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload;
                    e.yAxis[n.id] !== void 0 &&
                        (n.id !== r.id && delete e.yAxis[n.id],
                        (e.yAxis[r.id] = U(r)));
                },
                prepare: z(),
            },
            removeYAxis: {
                reducer(e, t) {
                    delete e.yAxis[t.payload.id];
                },
                prepare: z(),
            },
            addZAxis: {
                reducer(e, t) {
                    e.zAxis[t.payload.id] = U(t.payload);
                },
                prepare: z(),
            },
            replaceZAxis: {
                reducer(e, t) {
                    var { prev: n, next: r } = t.payload;
                    e.zAxis[n.id] !== void 0 &&
                        (n.id !== r.id && delete e.zAxis[n.id],
                        (e.zAxis[r.id] = U(r)));
                },
                prepare: z(),
            },
            removeZAxis: {
                reducer(e, t) {
                    delete e.zAxis[t.payload.id];
                },
                prepare: z(),
            },
            updateYAxisWidth(e, t) {
                var { id: n, width: r } = t.payload,
                    i = e.yAxis[n];
                if (i) {
                    var a = i.widthHistory || [];
                    if (
                        a.length === 3 &&
                        a[0] === a[2] &&
                        r === a[1] &&
                        r !== i.width &&
                        Math.abs(r - (a[0] ?? 0)) <= 1
                    )
                        return;
                    var o = [...a, r].slice(-3);
                    e.yAxis[n] = PD(
                        PD({}, i),
                        {},
                        { width: r, widthHistory: o },
                    );
                }
            },
        },
    }),
    {
        addXAxis: zD,
        replaceXAxis: BD,
        removeXAxis: VD,
        addYAxis: HD,
        replaceYAxis: UD,
        removeYAxis: WD,
        addZAxis: GD,
        replaceZAxis: KD,
        removeZAxis: qD,
        updateYAxisWidth: JD,
    } = RD.actions,
    YD = RD.reducer,
    XD = R(
        [
            R([V], (e) => ({
                top: e.top,
                bottom: e.bottom,
                left: e.left,
                right: e.right,
            })),
            ns,
            rs,
        ],
        (e, t, n) => {
            if (e && t != null && n != null)
                return {
                    x: e.left,
                    y: e.top,
                    width: Math.max(0, t - e.left - e.right),
                    height: Math.max(0, n - e.top - e.bottom),
                };
        },
    ),
    ZD = () => L(XD),
    QD = () => L(xC),
    $D = (e) => {
        var { chartData: t } = e,
            n = I(),
            r = Ss();
        return (
            (0, j.useEffect)(
                () =>
                    r
                        ? () => {}
                        : (n(zw(t)),
                          () => {
                              n(zw(void 0));
                          }),
                [t, n, r],
            ),
            null
        );
    },
    eO = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    tO = Ma({
        name: `brush`,
        initialState: eO,
        reducers: {
            setBrushSettings(e, t) {
                return t.payload == null ? eO : t.payload;
            },
        },
    }),
    { setBrushSettings: nO } = tO.actions,
    rO = tO.reducer;
function iO(e) {
    return ((e % 180) + 180) % 180;
}
var aO = function (e) {
        var { width: t, height: n } = e,
            r =
                (iO(
                    arguments.length > 1 && arguments[1] !== void 0
                        ? arguments[1]
                        : 0,
                ) *
                    Math.PI) /
                180,
            i = Math.atan(n / t),
            a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
        return Math.abs(a);
    },
    oO = Ma({
        name: `referenceElements`,
        initialState: { dots: [], areas: [], lines: [] },
        reducers: {
            addDot: (e, t) => {
                e.dots.push(t.payload);
            },
            removeDot: (e, t) => {
                var n = ia(e).dots.findIndex((e) => e === t.payload);
                n !== -1 && e.dots.splice(n, 1);
            },
            addArea: (e, t) => {
                e.areas.push(t.payload);
            },
            removeArea: (e, t) => {
                var n = ia(e).areas.findIndex((e) => e === t.payload);
                n !== -1 && e.areas.splice(n, 1);
            },
            addLine: (e, t) => {
                e.lines.push(U(t.payload));
            },
            removeLine: (e, t) => {
                var n = ia(e).lines.findIndex((e) => e === t.payload);
                n !== -1 && e.lines.splice(n, 1);
            },
        },
    }),
    {
        addDot: sO,
        removeDot: cO,
        addArea: lO,
        removeArea: uO,
        addLine: dO,
        removeLine: fO,
    } = oO.actions,
    pO = oO.reducer,
    mO = (0, j.createContext)(void 0),
    hO = (e) => {
        var { children: t } = e,
            [n] = (0, j.useState)(`${Nn(`recharts`)}-clip`),
            r = ZD();
        if (r == null) return null;
        var { x: i, y: a, width: o, height: s } = r;
        return j.createElement(
            mO.Provider,
            { value: n },
            j.createElement(
                `defs`,
                null,
                j.createElement(
                    `clipPath`,
                    { id: n },
                    j.createElement(`rect`, {
                        x: i,
                        y: a,
                        height: s,
                        width: o,
                    }),
                ),
            ),
            t,
        );
    };
function gO(e, t) {
    if (t < 1) return [];
    if (t === 1) return e;
    for (var n = [], r = 0; r < e.length; r += t) {
        var i = e[r];
        i !== void 0 && n.push(i);
    }
    return n;
}
function _O(e, t, n) {
    return aO({ width: e.width + t.width, height: e.height + t.height }, n);
}
function vO(e, t, n) {
    var r = n === `width`,
        { x: i, y: a, width: o, height: s } = e;
    return t === 1
        ? { start: r ? i : a, end: r ? i + o : a + s }
        : { start: r ? i + o : a + s, end: r ? i : a };
}
function yO(e, t, n, r, i) {
    if (e * t < e * r || e * t > e * i) return !1;
    var a = n();
    return e * (t - (e * a) / 2 - r) >= 0 && e * (t + (e * a) / 2 - i) <= 0;
}
function bO(e, t) {
    return gO(e, t + 1);
}
function xO(e, t, n, r, i) {
    for (
        var a = (r || []).slice(),
            { start: o, end: s } = t,
            c = 0,
            l = 1,
            u = o,
            d = function () {
                var t = r?.[c];
                if (t === void 0) return { v: gO(r, l) };
                var a = c,
                    d,
                    f = () => (d === void 0 && (d = n(t, a)), d),
                    p = t.coordinate,
                    m = c === 0 || yO(e, p, f, u, s);
                (m || ((c = 0), (u = o), (l += 1)),
                    m && ((u = p + e * (f() / 2 + i)), (c += l)));
            },
            f;
        l <= a.length;
    )
        if (((f = d()), f)) return f.v;
    return [];
}
function SO(e, t, n, r, i) {
    var a = (r || []).slice().length;
    if (a === 0) return [];
    for (var { start: o, end: s } = t, c = 1; c <= a; c++) {
        for (
            var l = (a - 1) % c,
                u = o,
                d = !0,
                f = function () {
                    var t = r[m];
                    if (t == null) return 0;
                    var a = m,
                        o,
                        c = () => (o === void 0 && (o = n(t, a)), o),
                        f = t.coordinate,
                        p = m === l || yO(e, f, c, u, s);
                    if (!p) return ((d = !1), 1);
                    p && (u = f + e * (c() / 2 + i));
                },
                p,
                m = l;
            m < a && ((p = f()), p === 0 || p !== 1);
            m += c
        );
        if (d) {
            for (var h = [], g = l; g < a; g += c) {
                var _ = r[g];
                _ != null && h.push(_);
            }
            return h;
        }
    }
    return [];
}
function CO(e, t) {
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
function wO(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? CO(Object(n), !0).forEach(function (t) {
                  TO(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : CO(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function TO(e, t, n) {
    return (
        (t = EO(t)) in e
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
function EO(e) {
    var t = DO(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function DO(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function OO(e, t, n, r, i) {
    for (
        var a = (r || []).slice(),
            o = a.length,
            { start: s } = t,
            { end: c } = t,
            l = function (t) {
                var r = a[t];
                if (r == null) return 1;
                var l = r,
                    u,
                    d = () => (u === void 0 && (u = n(r, t)), u);
                if (t === o - 1) {
                    var f = e * (l.coordinate + (e * d()) / 2 - c);
                    a[t] = l = wO(
                        wO({}, l),
                        {},
                        {
                            tickCoord:
                                f > 0 ? l.coordinate - f * e : l.coordinate,
                        },
                    );
                } else
                    a[t] = l = wO(wO({}, l), {}, { tickCoord: l.coordinate });
                l.tickCoord != null &&
                    yO(e, l.tickCoord, d, s, c) &&
                    ((c = l.tickCoord - e * (d() / 2 + i)),
                    (a[t] = wO(wO({}, l), {}, { isShow: !0 })));
            },
            u = o - 1;
        u >= 0;
        u--
    )
        if (l(u)) continue;
    return a;
}
function kO(e, t, n, r, i, a) {
    var o = (r || []).slice(),
        s = o.length,
        { start: c, end: l } = t;
    if (a) {
        var u = r[s - 1];
        if (u != null) {
            var d = n(u, s - 1),
                f = e * (u.coordinate + (e * d) / 2 - l);
            ((o[s - 1] = u =
                wO(
                    wO({}, u),
                    {},
                    { tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate },
                )),
                u.tickCoord != null &&
                    yO(e, u.tickCoord, () => d, c, l) &&
                    ((l = u.tickCoord - e * (d / 2 + i)),
                    (o[s - 1] = wO(wO({}, u), {}, { isShow: !0 }))));
        }
    }
    for (
        var p = a ? s - 1 : s,
            m = function (t) {
                var r = o[t];
                if (r == null) return 1;
                var a = r,
                    s,
                    u = () => (s === void 0 && (s = n(r, t)), s);
                if (t === 0) {
                    var d = e * (a.coordinate - (e * u()) / 2 - c);
                    o[t] = a = wO(
                        wO({}, a),
                        {},
                        {
                            tickCoord:
                                d < 0 ? a.coordinate - d * e : a.coordinate,
                        },
                    );
                } else
                    o[t] = a = wO(wO({}, a), {}, { tickCoord: a.coordinate });
                a.tickCoord != null &&
                    yO(e, a.tickCoord, u, c, l) &&
                    ((c = a.tickCoord + e * (u() / 2 + i)),
                    (o[t] = wO(wO({}, a), {}, { isShow: !0 })));
            },
            h = 0;
        h < p;
        h++
    )
        if (m(h)) continue;
    return o;
}
function AO(e, t, n) {
    var {
        tick: r,
        ticks: i,
        viewBox: a,
        minTickGap: o,
        orientation: s,
        interval: c,
        tickFormatter: l,
        unit: u,
        angle: d,
    } = e;
    if (!i || !i.length || !r) return [];
    if (P(c) || zl.isSsr) return bO(i, P(c) ? c : 0) ?? [];
    var f = [],
        p = s === `top` || s === `bottom` ? `width` : `height`,
        m =
            u && p === `width`
                ? ET(u, { fontSize: t, letterSpacing: n })
                : { width: 0, height: 0 },
        h = (e, r) => {
            var i = typeof l == `function` ? l(e.value, r) : e.value;
            return p === `width`
                ? _O(ET(i, { fontSize: t, letterSpacing: n }), m, d)
                : ET(i, { fontSize: t, letterSpacing: n })[p];
        },
        g = i[0],
        _ = i[1],
        v =
            i.length >= 2 && g != null && _ != null
                ? On(_.coordinate - g.coordinate)
                : 1,
        y = vO(a, v, p);
    return c === `equidistantPreserveStart`
        ? xO(v, y, h, i, o)
        : c === `equidistantPreserveEnd`
          ? SO(v, y, h, i, o)
          : ((f =
                c === `preserveStart` || c === `preserveStartEnd`
                    ? kO(v, y, h, i, o, c === `preserveStartEnd`)
                    : OO(v, y, h, i, o)),
            f.filter((e) => e.isShow));
}
var jO = (e) => {
        var {
                ticks: t,
                label: n,
                labelGapWithTick: r = 5,
                tickSize: i = 0,
                tickMargin: a = 0,
            } = e,
            o = 0;
        if (t) {
            Array.from(t).forEach((e) => {
                if (e) {
                    var t = e.getBoundingClientRect();
                    t.width > o && (o = t.width);
                }
            });
            var s = n ? n.getBoundingClientRect().width : 0,
                c = i + a,
                l = o + c + s + (n ? r : 0);
            return Math.round(l);
        }
        return 0;
    },
    MO = Ma({
        name: `renderedTicks`,
        initialState: { xAxis: {}, yAxis: {} },
        reducers: {
            setRenderedTicks: (e, t) => {
                var { axisType: n, axisId: r, ticks: i } = t.payload;
                e[n][r] = U(i);
            },
            removeRenderedTicks: (e, t) => {
                var { axisType: n, axisId: r } = t.payload;
                delete e[n][r];
            },
        },
    }),
    { setRenderedTicks: NO, removeRenderedTicks: PO } = MO.actions,
    FO = MO.reducer,
    IO = [
        `axisLine`,
        `width`,
        `height`,
        `className`,
        `hide`,
        `ticks`,
        `axisType`,
        `axisId`,
    ];
function LO(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = RO(e, t);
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
function RO(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function zO() {
    return (
        (zO = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        zO.apply(null, arguments)
    );
}
function BO(e, t) {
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
function Q(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? BO(Object(n), !0).forEach(function (t) {
                  VO(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : BO(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function VO(e, t, n) {
    return (
        (t = HO(t)) in e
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
function HO(e) {
    var t = UO(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function UO(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var WO = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    viewBox: { x: 0, y: 0, width: 0, height: 0 },
    orientation: `bottom`,
    ticks: [],
    stroke: `#666`,
    tickLine: !0,
    axisLine: !0,
    tick: !0,
    mirror: !1,
    minTickGap: 5,
    tickSize: 6,
    tickMargin: 2,
    interval: `preserveEnd`,
    zIndex: Rf.axis,
};
function GO(e) {
    var {
        x: t,
        y: n,
        width: r,
        height: i,
        orientation: a,
        mirror: o,
        axisLine: s,
        otherSvgProps: c,
    } = e;
    if (!s) return null;
    var l = Q(Q(Q({}, c), Oe(s)), {}, { fill: `none` });
    if (a === `top` || a === `bottom`) {
        var u = +((a === `top` && !o) || (a === `bottom` && o));
        l = Q(Q({}, l), {}, { x1: t, y1: n + u * i, x2: t + r, y2: n + u * i });
    } else {
        var f = +((a === `left` && !o) || (a === `right` && o));
        l = Q(Q({}, l), {}, { x1: t + f * r, y1: n, x2: t + f * r, y2: n + i });
    }
    return j.createElement(
        `line`,
        zO({}, l, {
            className: S(`recharts-cartesian-axis-line`, d(s, `className`)),
        }),
    );
}
function KO(e, t, n, r, i, a, o, s, c) {
    var l,
        u,
        d,
        f,
        p,
        m,
        h = s ? -1 : 1,
        g = e.tickSize || o,
        _ = P(e.tickCoord) ? e.tickCoord : e.coordinate;
    switch (a) {
        case `top`:
            ((l = u = e.coordinate),
                (f = n + +!s * i),
                (d = f - h * g),
                (m = d - h * c),
                (p = _));
            break;
        case `left`:
            ((d = f = e.coordinate),
                (u = t + +!s * r),
                (l = u - h * g),
                (p = l - h * c),
                (m = _));
            break;
        case `right`:
            ((d = f = e.coordinate),
                (u = t + +s * r),
                (l = u + h * g),
                (p = l + h * c),
                (m = _));
            break;
        default:
            ((l = u = e.coordinate),
                (f = n + +s * i),
                (d = f + h * g),
                (m = d + h * c),
                (p = _));
    }
    return { line: { x1: l, y1: d, x2: u, y2: f }, tick: { x: p, y: m } };
}
function qO(e, t) {
    switch (e) {
        case `left`:
            return t ? `start` : `end`;
        case `right`:
            return t ? `end` : `start`;
        default:
            return `middle`;
    }
}
function JO(e, t) {
    switch (e) {
        case `left`:
        case `right`:
            return `middle`;
        case `top`:
            return t ? `start` : `end`;
        default:
            return t ? `end` : `start`;
    }
}
function YO(e) {
    var { option: t, tickProps: n, value: r } = e,
        i,
        a = S(n.className, `recharts-cartesian-axis-tick-value`);
    if (j.isValidElement(t))
        i = j.cloneElement(t, Q(Q({}, n), {}, { className: a }));
    else if (typeof t == `function`) i = t(Q(Q({}, n), {}, { className: a }));
    else {
        var o = `recharts-cartesian-axis-tick-value`;
        (typeof t != `boolean` && (o = S(o, lD(t))),
            (i = j.createElement(dE, zO({}, n, { className: o }), r)));
    }
    return i;
}
function XO(e) {
    var { ticks: t, axisType: n, axisId: r } = e,
        i = I();
    return (
        (0, j.useEffect)(
            () =>
                r == null || n == null
                    ? Bn
                    : (i(
                          NO({
                              ticks: t.map((e) => ({
                                  value: e.value,
                                  coordinate: e.coordinate,
                                  offset: e.offset,
                                  index: e.index,
                              })),
                              axisId: r,
                              axisType: n,
                          }),
                      ),
                      () => {
                          i(PO({ axisId: r, axisType: n }));
                      }),
            [i, t, r, n],
        ),
        null
    );
}
var ZO = (0, j.forwardRef)((e, t) => {
        var {
                ticks: n = [],
                tick: r,
                tickLine: i,
                stroke: a,
                tickFormatter: o,
                unit: s,
                padding: c,
                tickTextProps: l,
                orientation: u,
                mirror: f,
                x: p,
                y: m,
                width: h,
                height: g,
                tickSize: _,
                tickMargin: v,
                fontSize: y,
                letterSpacing: b,
                getTicksConfig: x,
                events: C,
                axisType: w,
                axisId: T,
            } = e,
            E = AO(Q(Q({}, x), {}, { ticks: n }), y, b),
            D = Oe(x),
            O = ke(r),
            k = eE(D.textAnchor) ? D.textAnchor : qO(u, f),
            ee = JO(u, f),
            te = {};
        typeof i == `object` && (te = i);
        var ne = Q(Q({}, D), {}, { fill: `none` }, te),
            A = E.map((e) => Q({ entry: e }, KO(e, p, m, h, g, u, _, f, v))),
            re = A.map((e) => {
                var { entry: t, line: n } = e;
                return j.createElement(
                    Ve,
                    {
                        className: `recharts-cartesian-axis-tick`,
                        key: `tick-${t.value}-${t.coordinate}-${t.tickCoord}`,
                    },
                    i &&
                        j.createElement(
                            `line`,
                            zO({}, ne, n, {
                                className: S(
                                    `recharts-cartesian-axis-tick-line`,
                                    d(i, `className`),
                                ),
                            }),
                        ),
                );
            }),
            ie = A.map((e, t) => {
                var { entry: n, tick: i } = e,
                    u = Q(
                        Q(
                            {},
                            Q(
                                Q(
                                    Q(
                                        Q({ verticalAnchor: ee }, D),
                                        {},
                                        {
                                            textAnchor: k,
                                            stroke: `none`,
                                            fill: a,
                                        },
                                        i,
                                    ),
                                    {},
                                    {
                                        index: t,
                                        payload: n,
                                        visibleTicksCount: E.length,
                                        tickFormatter: o,
                                        padding: c,
                                    },
                                    l,
                                ),
                                {},
                                { angle: l?.angle ?? D.angle ?? 0 },
                            ),
                        ),
                        O,
                    );
                return j.createElement(
                    Ve,
                    zO(
                        {
                            className: `recharts-cartesian-axis-tick-label`,
                            key: `tick-label-${n.value}-${n.coordinate}-${n.tickCoord}`,
                        },
                        Wn(C, n, t),
                    ),
                    r &&
                        j.createElement(YO, {
                            option: r,
                            tickProps: u,
                            value: `${typeof o == `function` ? o(n.value, t) : n.value}${s || ``}`,
                        }),
                );
            });
        return j.createElement(
            `g`,
            { className: `recharts-cartesian-axis-ticks recharts-${w}-ticks` },
            j.createElement(XO, { ticks: E, axisId: T, axisType: w }),
            ie.length > 0 &&
                j.createElement(
                    _w,
                    { zIndex: Rf.label },
                    j.createElement(
                        `g`,
                        {
                            className: `recharts-cartesian-axis-tick-labels recharts-${w}-tick-labels`,
                            ref: t,
                        },
                        ie,
                    ),
                ),
            re.length > 0 &&
                j.createElement(
                    `g`,
                    {
                        className: `recharts-cartesian-axis-tick-lines recharts-${w}-tick-lines`,
                    },
                    re,
                ),
        );
    }),
    QO = (0, j.forwardRef)((e, t) => {
        var {
                axisLine: n,
                width: r,
                height: i,
                className: a,
                hide: o,
                ticks: s,
                axisType: c,
                axisId: l,
            } = e,
            u = LO(e, IO),
            [d, f] = (0, j.useState)(``),
            [p, m] = (0, j.useState)(``),
            h = (0, j.useRef)(null);
        (0, j.useImperativeHandle)(t, () => ({
            getCalculatedWidth: () =>
                jO({
                    ticks: h.current,
                    label: e.labelRef?.current,
                    labelGapWithTick: 5,
                    tickSize: e.tickSize,
                    tickMargin: e.tickMargin,
                }),
        }));
        var g = (0, j.useCallback)(
            (e) => {
                if (e) {
                    var t = e.getElementsByClassName(
                        `recharts-cartesian-axis-tick-value`,
                    );
                    h.current = t;
                    var n = t[0];
                    if (n) {
                        var r = window.getComputedStyle(n),
                            i = r.fontSize,
                            a = r.letterSpacing;
                        (i !== d || a !== p) && (f(i), m(a));
                    }
                }
            },
            [d, p],
        );
        return o || (r != null && r <= 0) || (i != null && i <= 0)
            ? null
            : j.createElement(
                  _w,
                  { zIndex: e.zIndex },
                  j.createElement(
                      Ve,
                      { className: S(`recharts-cartesian-axis`, a) },
                      j.createElement(GO, {
                          x: e.x,
                          y: e.y,
                          width: r,
                          height: i,
                          orientation: e.orientation,
                          mirror: e.mirror,
                          axisLine: n,
                          otherSvgProps: Oe(e),
                      }),
                      j.createElement(ZO, {
                          ref: g,
                          axisType: c,
                          events: u,
                          fontSize: d,
                          getTicksConfig: e,
                          height: e.height,
                          letterSpacing: p,
                          mirror: e.mirror,
                          orientation: e.orientation,
                          padding: e.padding,
                          stroke: e.stroke,
                          tick: e.tick,
                          tickFormatter: e.tickFormatter,
                          tickLine: e.tickLine,
                          tickMargin: e.tickMargin,
                          tickSize: e.tickSize,
                          tickTextProps: e.tickTextProps,
                          ticks: s,
                          unit: e.unit,
                          width: e.width,
                          x: e.x,
                          y: e.y,
                          axisId: l,
                      }),
                      j.createElement(
                          kE,
                          {
                              x: e.x,
                              y: e.y,
                              width: e.width,
                              height: e.height,
                              lowerWidth: e.width,
                              upperWidth: e.width,
                          },
                          j.createElement(UE, {
                              label: e.label,
                              labelRef: e.labelRef,
                          }),
                          e.children,
                      ),
                  ),
              );
    }),
    $O = j.forwardRef((e, t) => {
        var n = Xn(e, WO);
        return j.createElement(QO, zO({}, n, { ref: t }));
    });
$O.displayName = `CartesianAxis`;
var ek = [`x1`, `y1`, `x2`, `y2`, `key`],
    tk = [`offset`],
    nk = [`xAxisId`, `yAxisId`],
    rk = [`xAxisId`, `yAxisId`];
function ik(e, t) {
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
function ak(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? ik(Object(n), !0).forEach(function (t) {
                  ok(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : ik(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function ok(e, t, n) {
    return (
        (t = sk(t)) in e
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
function sk(e) {
    var t = ck(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function ck(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function lk() {
    return (
        (lk = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        lk.apply(null, arguments)
    );
}
function uk(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = dk(e, t);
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
function dk(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var fk = (e) => {
    var { fill: t } = e;
    if (!t || t === `none`) return null;
    var { fillOpacity: n, x: r, y: i, width: a, height: o, ry: s } = e;
    return j.createElement(`rect`, {
        x: r,
        y: i,
        ry: s,
        width: a,
        height: o,
        stroke: `none`,
        fill: t,
        fillOpacity: n,
        className: `recharts-cartesian-grid-bg`,
    });
};
function pk(e) {
    var { option: t, lineItemProps: n } = e,
        r;
    if (j.isValidElement(t)) r = j.cloneElement(t, n);
    else if (typeof t == `function`) r = t(n);
    else {
        var { x1: i, y1: a, x2: o, y2: s, key: c } = n,
            l = Oe(uk(n, ek)) ?? {},
            { offset: u } = l,
            d = uk(l, tk);
        r = j.createElement(
            `line`,
            lk({}, d, { x1: i, y1: a, x2: o, y2: s, fill: `none`, key: c }),
        );
    }
    return r;
}
function mk(e) {
    var { x: t, width: n, horizontal: r = !0, horizontalPoints: i } = e;
    if (!r || !i || !i.length) return null;
    var { xAxisId: a, yAxisId: o } = e,
        s = uk(e, nk),
        c = i.map((e, i) => {
            var a = ak(
                ak({}, s),
                {},
                { x1: t, y1: e, x2: t + n, y2: e, key: `line-${i}`, index: i },
            );
            return j.createElement(pk, {
                key: `line-${i}`,
                option: r,
                lineItemProps: a,
            });
        });
    return j.createElement(
        `g`,
        { className: `recharts-cartesian-grid-horizontal` },
        c,
    );
}
function hk(e) {
    var { y: t, height: n, vertical: r = !0, verticalPoints: i } = e;
    if (!r || !i || !i.length) return null;
    var { xAxisId: a, yAxisId: o } = e,
        s = uk(e, rk),
        c = i.map((e, i) => {
            var a = ak(
                ak({}, s),
                {},
                { x1: e, y1: t, x2: e, y2: t + n, key: `line-${i}`, index: i },
            );
            return j.createElement(pk, {
                option: r,
                lineItemProps: a,
                key: `line-${i}`,
            });
        });
    return j.createElement(
        `g`,
        { className: `recharts-cartesian-grid-vertical` },
        c,
    );
}
function gk(e) {
    var {
        horizontalFill: t,
        fillOpacity: n,
        x: r,
        y: i,
        width: a,
        height: o,
        horizontalPoints: s,
        horizontal: c = !0,
    } = e;
    if (!c || !t || !t.length || s == null) return null;
    var l = s.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
    i !== l[0] && l.unshift(0);
    var u = l.map((e, s) => {
        var c = l[s + 1],
            u = c == null ? i + o - e : c - e;
        if (u <= 0) return null;
        var d = s % t.length;
        return j.createElement(`rect`, {
            key: `react-${s}`,
            y: e,
            x: r,
            height: u,
            width: a,
            stroke: `none`,
            fill: t[d],
            fillOpacity: n,
            className: `recharts-cartesian-grid-bg`,
        });
    });
    return j.createElement(
        `g`,
        { className: `recharts-cartesian-gridstripes-horizontal` },
        u,
    );
}
function _k(e) {
    var {
        vertical: t = !0,
        verticalFill: n,
        fillOpacity: r,
        x: i,
        y: a,
        width: o,
        height: s,
        verticalPoints: c,
    } = e;
    if (!t || !n || !n.length) return null;
    var l = c.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
    i !== l[0] && l.unshift(0);
    var u = l.map((e, t) => {
        var c = l[t + 1],
            u = c == null ? i + o - e : c - e;
        if (u <= 0) return null;
        var d = t % n.length;
        return j.createElement(`rect`, {
            key: `react-${t}`,
            x: e,
            y: a,
            width: u,
            height: s,
            stroke: `none`,
            fill: n[d],
            fillOpacity: r,
            className: `recharts-cartesian-grid-bg`,
        });
    });
    return j.createElement(
        `g`,
        { className: `recharts-cartesian-gridstripes-vertical` },
        u,
    );
}
var vk = (e, t) => {
        var { xAxis: n, width: r, height: i, offset: a } = e;
        return Lo(
            AO(
                ak(
                    ak(ak({}, WO), n),
                    {},
                    {
                        ticks: Ro(n, !0),
                        viewBox: { x: 0, y: 0, width: r, height: i },
                    },
                ),
            ),
            a.left,
            a.left + a.width,
            t,
        );
    },
    yk = (e, t) => {
        var { yAxis: n, width: r, height: i, offset: a } = e;
        return Lo(
            AO(
                ak(
                    ak(ak({}, WO), n),
                    {},
                    {
                        ticks: Ro(n, !0),
                        viewBox: { x: 0, y: 0, width: r, height: i },
                    },
                ),
            ),
            a.top,
            a.top + a.height,
            t,
        );
    },
    bk = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: `#ccc`,
        fill: `none`,
        verticalFill: [],
        horizontalFill: [],
        xAxisId: 0,
        yAxisId: 0,
        syncWithTicks: !1,
        zIndex: Rf.grid,
    };
function xk(e) {
    var t = Xs(),
        n = Zs(),
        r = Ys(),
        i = ak(
            ak({}, Xn(e, bk)),
            {},
            {
                x: P(e.x) ? e.x : r.left,
                y: P(e.y) ? e.y : r.top,
                width: P(e.width) ? e.width : r.width,
                height: P(e.height) ? e.height : r.height,
            },
        ),
        {
            xAxisId: a,
            yAxisId: o,
            x: s,
            y: c,
            width: l,
            height: u,
            syncWithTicks: d,
            horizontalValues: f,
            verticalValues: p,
        } = i,
        m = Ss(),
        h = L((e) => Gx(e, `xAxis`, a, m)),
        g = L((e) => Gx(e, `yAxis`, o, m));
    if (!Oo(l) || !Oo(u) || !P(s) || !P(c)) return null;
    var _ = i.verticalCoordinatesGenerator || vk,
        v = i.horizontalCoordinatesGenerator || yk,
        { horizontalPoints: y, verticalPoints: b } = i;
    if ((!y || !y.length) && typeof v == `function`) {
        var x = f && f.length,
            S = v(
                {
                    yAxis: g
                        ? ak(ak({}, g), {}, { ticks: x ? f : g.ticks })
                        : void 0,
                    width: t ?? l,
                    height: n ?? u,
                    offset: r,
                },
                x ? !0 : d,
            );
        (Ts(
            Array.isArray(S),
            `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof S}]`,
        ),
            Array.isArray(S) && (y = S));
    }
    if ((!b || !b.length) && typeof _ == `function`) {
        var C = p && p.length,
            w = _(
                {
                    xAxis: h
                        ? ak(ak({}, h), {}, { ticks: C ? p : h.ticks })
                        : void 0,
                    width: t ?? l,
                    height: n ?? u,
                    offset: r,
                },
                C ? !0 : d,
            );
        (Ts(
            Array.isArray(w),
            `verticalCoordinatesGenerator should return Array but instead it returned [${typeof w}]`,
        ),
            Array.isArray(w) && (b = w));
    }
    return j.createElement(
        _w,
        { zIndex: i.zIndex },
        j.createElement(
            `g`,
            { className: `recharts-cartesian-grid` },
            j.createElement(fk, {
                fill: i.fill,
                fillOpacity: i.fillOpacity,
                x: i.x,
                y: i.y,
                width: i.width,
                height: i.height,
                ry: i.ry,
            }),
            j.createElement(gk, lk({}, i, { horizontalPoints: y })),
            j.createElement(_k, lk({}, i, { verticalPoints: b })),
            j.createElement(
                mk,
                lk({}, i, {
                    offset: r,
                    horizontalPoints: y,
                    xAxis: h,
                    yAxis: g,
                }),
            ),
            j.createElement(
                hk,
                lk({}, i, { offset: r, verticalPoints: b, xAxis: h, yAxis: g }),
            ),
        ),
    );
}
xk.displayName = `CartesianGrid`;
var Sk = Ma({
        name: `errorBars`,
        initialState: {},
        reducers: {
            addErrorBar: (e, t) => {
                var { itemId: n, errorBar: r } = t.payload;
                (e[n] || (e[n] = []), e[n].push(r));
            },
            replaceErrorBar: (e, t) => {
                var { itemId: n, prev: r, next: i } = t.payload;
                e[n] &&
                    (e[n] = e[n].map((e) =>
                        e.dataKey === r.dataKey && e.direction === r.direction
                            ? i
                            : e,
                    ));
            },
            removeErrorBar: (e, t) => {
                var { itemId: n, errorBar: r } = t.payload;
                e[n] &&
                    (e[n] = e[n].filter(
                        (e) =>
                            e.dataKey !== r.dataKey ||
                            e.direction !== r.direction,
                    ));
            },
        },
    }),
    { addErrorBar: Ck, replaceErrorBar: wk, removeErrorBar: Tk } = Sk.actions,
    Ek = Sk.reducer;
function Dk(e, t) {
    var n = L((t) => Xy(t, e)),
        r = L((e) => Qy(e, t)),
        i = n?.allowDataOverflow ?? Y.allowDataOverflow,
        a = r?.allowDataOverflow ?? X.allowDataOverflow;
    return { needClip: i || a, needClipX: i, needClipY: a };
}
function Ok(e) {
    var { xAxisId: t, yAxisId: n, clipPathId: r } = e,
        i = ZD(),
        { needClipX: a, needClipY: o, needClip: s } = Dk(t, n);
    if (!s || !i) return null;
    var { x: c, y: l, width: u, height: d } = i;
    return j.createElement(
        `clipPath`,
        { id: `clipPath-${r}` },
        j.createElement(`rect`, {
            x: a ? c : c - u / 2,
            y: o ? l : l - d / 2,
            width: a ? u : u * 2,
            height: o ? d : d * 2,
        }),
    );
}
function kk(e, t) {
    return (
        e.graphicalItems.cartesianItems.find((e) => e.id === t)?.xAxisId ?? 0
    );
}
function Ak(e, t) {
    return (
        e.graphicalItems.cartesianItems.find((e) => e.id === t)?.yAxisId ?? 0
    );
}
var jk = [`domain`, `range`],
    Mk = [`domain`, `range`];
function Nk(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Pk(e, t);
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
function Pk(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function Fk(e, t) {
    return e === t
        ? !0
        : Array.isArray(e) &&
            e.length === 2 &&
            Array.isArray(t) &&
            t.length === 2
          ? e[0] === t[0] && e[1] === t[1]
          : !1;
}
function Ik(e, t) {
    if (e === t) return !0;
    var { domain: n, range: r } = e,
        i = Nk(e, jk),
        { domain: a, range: o } = t,
        s = Nk(t, Mk);
    return !Fk(n, a) || !Fk(r, o) ? !1 : Sl(i, s);
}
var Lk = [`type`],
    Rk = [`dangerouslySetInnerHTML`, `ticks`, `scale`],
    zk = [`id`, `scale`];
function Bk() {
    return (
        (Bk = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Bk.apply(null, arguments)
    );
}
function Vk(e, t) {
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
function Hk(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Vk(Object(n), !0).forEach(function (t) {
                  Uk(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Vk(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Uk(e, t, n) {
    return (
        (t = Wk(t)) in e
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
function Wk(e) {
    var t = Gk(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Gk(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function Kk(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = qk(e, t);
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
function qk(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function Jk(e) {
    var t = I(),
        n = (0, j.useRef)(null),
        r = $s(),
        { type: i } = e,
        a = Kk(e, Lk),
        o = Hf(r, `xAxis`, i),
        s = (0, j.useMemo)(() => {
            if (o != null) return Hk(Hk({}, a), {}, { type: o });
        }, [a, o]);
    return (
        (0, j.useLayoutEffect)(() => {
            s != null &&
                (n.current === null
                    ? t(zD(s))
                    : n.current !== s && t(BD({ prev: n.current, next: s })),
                (n.current = s));
        }, [s, t]),
        (0, j.useLayoutEffect)(
            () => () => {
                n.current &&= (t(VD(n.current)), null);
            },
            [t],
        ),
        null
    );
}
var Yk = (e) => {
        var { xAxisId: t, className: n } = e,
            r = L(bs),
            i = Ss(),
            a = `xAxis`,
            o = L((e) => Kx(e, a, t, i)),
            s = L((e) => Px(e, t)),
            c = L((e) => zx(e, t)),
            l = L((e) => Yy(e, t));
        if (s == null || c == null || l == null) return null;
        var { dangerouslySetInnerHTML: u, ticks: d, scale: f } = e,
            p = Kk(e, Rk),
            { id: m, scale: h } = l,
            g = Kk(l, zk);
        return j.createElement(
            $O,
            Bk({}, p, g, {
                x: c.x,
                y: c.y,
                width: s.width,
                height: s.height,
                className: S(`recharts-${a} ${a}`, n),
                viewBox: r,
                ticks: o,
                axisType: a,
                axisId: t,
            }),
        );
    },
    Xk = {
        allowDataOverflow: Y.allowDataOverflow,
        allowDecimals: Y.allowDecimals,
        allowDuplicatedCategory: Y.allowDuplicatedCategory,
        angle: Y.angle,
        axisLine: WO.axisLine,
        height: Y.height,
        hide: !1,
        includeHidden: Y.includeHidden,
        interval: Y.interval,
        label: !1,
        minTickGap: Y.minTickGap,
        mirror: Y.mirror,
        orientation: Y.orientation,
        padding: Y.padding,
        reversed: Y.reversed,
        scale: Y.scale,
        tick: Y.tick,
        tickCount: Y.tickCount,
        tickLine: WO.tickLine,
        tickSize: WO.tickSize,
        type: Y.type,
        niceTicks: Y.niceTicks,
        xAxisId: 0,
    },
    Zk = j.memo((e) => {
        var t = Xn(e, Xk);
        return j.createElement(
            j.Fragment,
            null,
            j.createElement(Jk, {
                allowDataOverflow: t.allowDataOverflow,
                allowDecimals: t.allowDecimals,
                allowDuplicatedCategory: t.allowDuplicatedCategory,
                angle: t.angle,
                dataKey: t.dataKey,
                domain: t.domain,
                height: t.height,
                hide: t.hide,
                id: t.xAxisId,
                includeHidden: t.includeHidden,
                interval: t.interval,
                minTickGap: t.minTickGap,
                mirror: t.mirror,
                name: t.name,
                orientation: t.orientation,
                padding: t.padding,
                reversed: t.reversed,
                scale: t.scale,
                tick: t.tick,
                tickCount: t.tickCount,
                tickFormatter: t.tickFormatter,
                ticks: t.ticks,
                type: t.type,
                unit: t.unit,
                niceTicks: t.niceTicks,
            }),
            j.createElement(Yk, t),
        );
    }, Ik);
Zk.displayName = `XAxis`;
var Qk = [`type`],
    $k = [`dangerouslySetInnerHTML`, `ticks`, `scale`],
    eA = [`id`, `scale`];
function tA() {
    return (
        (tA = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        tA.apply(null, arguments)
    );
}
function nA(e, t) {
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
function rA(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? nA(Object(n), !0).forEach(function (t) {
                  iA(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : nA(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function iA(e, t, n) {
    return (
        (t = aA(t)) in e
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
function aA(e) {
    var t = oA(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function oA(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function sA(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = cA(e, t);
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
function cA(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function lA(e) {
    var t = I(),
        n = (0, j.useRef)(null),
        r = $s(),
        { type: i } = e,
        a = sA(e, Qk),
        o = Hf(r, `yAxis`, i),
        s = (0, j.useMemo)(() => {
            if (o != null) return rA(rA({}, a), {}, { type: o });
        }, [o, a]);
    return (
        (0, j.useLayoutEffect)(() => {
            s != null &&
                (n.current === null
                    ? t(HD(s))
                    : n.current !== s && t(UD({ prev: n.current, next: s })),
                (n.current = s));
        }, [s, t]),
        (0, j.useLayoutEffect)(
            () => () => {
                n.current &&= (t(WD(n.current)), null);
            },
            [t],
        ),
        null
    );
}
function uA(e) {
    var { yAxisId: t, className: n, width: r, label: i } = e,
        a = (0, j.useRef)(null),
        o = (0, j.useRef)(null),
        s = L(bs),
        c = Ss(),
        l = I(),
        u = `yAxis`,
        d = L((e) => Vx(e, t)),
        f = L((e) => Bx(e, t)),
        p = L((e) => Kx(e, u, t, c)),
        m = L((e) => Zy(e, t));
    if (
        ((0, j.useLayoutEffect)(() => {
            if (
                !(
                    r !== `auto` ||
                    !d ||
                    PE(i) ||
                    (0, j.isValidElement)(i) ||
                    m == null
                )
            ) {
                var e = a.current;
                if (e) {
                    var n = e.getCalculatedWidth();
                    Math.round(d.width) !== Math.round(n) &&
                        l(JD({ id: t, width: n }));
                }
            }
        }, [p, d, l, i, t, r, m]),
        d == null || f == null || m == null)
    )
        return null;
    var { dangerouslySetInnerHTML: h, ticks: g, scale: _ } = e,
        v = sA(e, $k),
        { id: y, scale: b } = m,
        x = sA(m, eA);
    return j.createElement(
        $O,
        tA({}, v, x, {
            ref: a,
            labelRef: o,
            x: f.x,
            y: f.y,
            tickTextProps: r === `auto` ? { width: void 0 } : { width: r },
            width: d.width,
            height: d.height,
            className: S(`recharts-${u} ${u}`, n),
            viewBox: s,
            ticks: p,
            axisType: u,
            axisId: t,
        }),
    );
}
var dA = {
        allowDataOverflow: X.allowDataOverflow,
        allowDecimals: X.allowDecimals,
        allowDuplicatedCategory: X.allowDuplicatedCategory,
        angle: X.angle,
        axisLine: WO.axisLine,
        hide: !1,
        includeHidden: X.includeHidden,
        interval: X.interval,
        label: !1,
        minTickGap: X.minTickGap,
        mirror: X.mirror,
        orientation: X.orientation,
        padding: X.padding,
        reversed: X.reversed,
        scale: X.scale,
        tick: X.tick,
        tickCount: X.tickCount,
        tickLine: WO.tickLine,
        tickSize: WO.tickSize,
        type: X.type,
        niceTicks: X.niceTicks,
        width: X.width,
        yAxisId: 0,
    },
    fA = j.memo((e) => {
        var t = Xn(e, dA);
        return j.createElement(
            j.Fragment,
            null,
            j.createElement(lA, {
                interval: t.interval,
                id: t.yAxisId,
                scale: t.scale,
                type: t.type,
                domain: t.domain,
                allowDataOverflow: t.allowDataOverflow,
                dataKey: t.dataKey,
                allowDuplicatedCategory: t.allowDuplicatedCategory,
                allowDecimals: t.allowDecimals,
                tickCount: t.tickCount,
                padding: t.padding,
                includeHidden: t.includeHidden,
                reversed: t.reversed,
                ticks: t.ticks,
                width: t.width,
                orientation: t.orientation,
                mirror: t.mirror,
                hide: t.hide,
                unit: t.unit,
                name: t.name,
                angle: t.angle,
                minTickGap: t.minTickGap,
                tick: t.tick,
                tickFormatter: t.tickFormatter,
                niceTicks: t.niceTicks,
            }),
            j.createElement(uA, t),
        );
    }, Ik);
fA.displayName = `YAxis`;
var pA = R([(e, t) => t, H, ip, fp, sC, lC, HC, V], ew);
function mA(e) {
    return (
        `getBBox` in e.currentTarget &&
        typeof e.currentTarget.getBBox == `function`
    );
}
function hA(e) {
    var t = e.currentTarget.getBoundingClientRect(),
        n,
        r;
    if (mA(e)) {
        var i = e.currentTarget.getBBox();
        ((n = i.width > 0 ? t.width / i.width : 1),
            (r = i.height > 0 ? t.height / i.height : 1));
    } else {
        var a = e.currentTarget;
        ((n = a.offsetWidth > 0 ? t.width / a.offsetWidth : 1),
            (r = a.offsetHeight > 0 ? t.height / a.offsetHeight : 1));
    }
    var o = (e, i) => ({
        relativeX: Math.round((e - t.left) / n),
        relativeY: Math.round((i - t.top) / r),
    });
    return `touches` in e
        ? Array.from(e.touches).map((e) => o(e.clientX, e.clientY))
        : o(e.clientX, e.clientY);
}
var gA = da(`mouseClick`),
    _A = yo();
_A.startListening({
    actionCreator: gA,
    effect: (e, t) => {
        var n = e.payload,
            r = pA(t.getState(), hA(n));
        r?.activeIndex != null &&
            t.dispatch(
                mS({
                    activeIndex: r.activeIndex,
                    activeDataKey: void 0,
                    activeCoordinate: r.activeCoordinate,
                }),
            );
    },
});
var vA = da(`mouseMove`),
    yA = yo(),
    bA = null,
    xA = null,
    SA = null;
yA.startListening({
    actionCreator: vA,
    effect: (e, t) => {
        var n = e.payload,
            { throttleDelay: r, throttledEvents: i } =
                t.getState().eventSettings,
            a = i === `all` || i?.includes(`mousemove`);
        (bA !== null && (cancelAnimationFrame(bA), (bA = null)),
            xA === null ||
                (typeof r == `number` && a) ||
                (clearTimeout(xA), (xA = null)),
            (SA = hA(n)));
        var o = () => {
            var e = t.getState(),
                n = $x(e, e.tooltip.settings.shared);
            if (!SA) ((bA = null), (xA = null));
            else {
                if (n === `axis`) {
                    var r = pA(e, SA);
                    r?.activeIndex == null
                        ? t.dispatch(dS())
                        : t.dispatch(
                              pS({
                                  activeIndex: r.activeIndex,
                                  activeDataKey: void 0,
                                  activeCoordinate: r.activeCoordinate,
                              }),
                          );
                }
                ((bA = null), (xA = null));
            }
        };
        a
            ? r === `raf`
                ? (bA = requestAnimationFrame(o))
                : typeof r == `number` && xA === null && (xA = setTimeout(o, r))
            : o();
    },
});
function CA(e, t) {
    return t instanceof HTMLElement
        ? `HTMLElement <${t.tagName} class="${t.className}">`
        : t === window
          ? `global.window`
          : e === `children` && typeof t == `object` && t
            ? `<<CHILDREN>>`
            : t;
}
var wA = {
        accessibilityLayer: !0,
        barCategoryGap: `10%`,
        barGap: 4,
        barSize: void 0,
        className: void 0,
        maxBarSize: void 0,
        stackOffset: `none`,
        syncId: void 0,
        syncMethod: `index`,
        baseValue: void 0,
        reverseStackOrder: !1,
    },
    TA = Ma({
        name: `rootProps`,
        initialState: wA,
        reducers: {
            updateOptions: (e, t) => {
                ((e.accessibilityLayer = t.payload.accessibilityLayer),
                    (e.barCategoryGap = t.payload.barCategoryGap),
                    (e.barGap = t.payload.barGap ?? wA.barGap),
                    (e.barSize = t.payload.barSize),
                    (e.maxBarSize = t.payload.maxBarSize),
                    (e.stackOffset = t.payload.stackOffset),
                    (e.syncId = t.payload.syncId),
                    (e.syncMethod = t.payload.syncMethod),
                    (e.className = t.payload.className),
                    (e.baseValue = t.payload.baseValue),
                    (e.reverseStackOrder = t.payload.reverseStackOrder));
            },
        },
    }),
    EA = TA.reducer,
    { updateOptions: DA } = TA.actions,
    OA = Ma({
        name: `polarOptions`,
        initialState: null,
        reducers: {
            updatePolarOptions: (e, t) =>
                e === null
                    ? t.payload
                    : ((e.startAngle = t.payload.startAngle),
                      (e.endAngle = t.payload.endAngle),
                      (e.cx = t.payload.cx),
                      (e.cy = t.payload.cy),
                      (e.innerRadius = t.payload.innerRadius),
                      (e.outerRadius = t.payload.outerRadius),
                      e),
        },
    }),
    { updatePolarOptions: kA } = OA.actions,
    AA = OA.reducer,
    jA = da(`keyDown`),
    MA = da(`focus`),
    NA = da(`blur`),
    PA = yo(),
    FA = null,
    IA = null,
    LA = null;
(PA.startListening({
    actionCreator: jA,
    effect: (e, t) => {
        ((LA = e.payload),
            FA !== null && (cancelAnimationFrame(FA), (FA = null)));
        var { throttleDelay: n, throttledEvents: r } =
                t.getState().eventSettings,
            i = r === `all` || r.includes(`keydown`);
        IA === null ||
            (typeof n == `number` && i) ||
            (clearTimeout(IA), (IA = null));
        var a = () => {
            try {
                var e = t.getState();
                if (e.rootProps.accessibilityLayer === !1) return;
                var { keyboardInteraction: n } = e.tooltip,
                    r = LA;
                if (r !== `ArrowRight` && r !== `ArrowLeft` && r !== `Enter`)
                    return;
                var i = kS(n, YS(e), Eb(e), iC(e)),
                    a = i == null ? -1 : Number(i);
                if (!Number.isFinite(a) || a < 0) return;
                var o = lC(e);
                if (r === `Enter`) {
                    var s = qC(e, `axis`, `hover`, String(n.index));
                    t.dispatch(
                        gS({
                            active: !n.active,
                            activeIndex: n.index,
                            activeCoordinate: s,
                        }),
                    );
                    return;
                }
                var c = Yx(e) === `left-to-right` ? 1 : -1,
                    l = a + (r === `ArrowRight` ? 1 : -1) * c;
                if (o == null || l >= o.length || l < 0) return;
                var u = qC(e, `axis`, `hover`, String(l));
                t.dispatch(
                    gS({
                        active: !0,
                        activeIndex: l.toString(),
                        activeCoordinate: u,
                    }),
                );
            } finally {
                ((FA = null), (IA = null));
            }
        };
        i
            ? n === `raf`
                ? (FA = requestAnimationFrame(a))
                : typeof n == `number` &&
                  IA === null &&
                  (a(),
                  (LA = null),
                  (IA = setTimeout(() => {
                      LA ? a() : ((IA = null), (FA = null));
                  }, n)))
            : a();
    },
}),
    PA.startListening({
        actionCreator: MA,
        effect: (e, t) => {
            var n = t.getState();
            if (n.rootProps.accessibilityLayer !== !1) {
                var { keyboardInteraction: r } = n.tooltip;
                if (!r.active && r.index == null) {
                    var i = `0`,
                        a = qC(n, `axis`, `hover`, String(i));
                    t.dispatch(
                        gS({ active: !0, activeIndex: i, activeCoordinate: a }),
                    );
                }
            }
        },
    }),
    PA.startListening({
        actionCreator: NA,
        effect: (e, t) => {
            var n = t.getState();
            if (n.rootProps.accessibilityLayer !== !1) {
                var { keyboardInteraction: r } = n.tooltip;
                r.active &&
                    t.dispatch(
                        gS({
                            active: !1,
                            activeIndex: r.index,
                            activeCoordinate: r.coordinate,
                        }),
                    );
            }
        },
    }));
function RA(e) {
    e.persist();
    var { currentTarget: t } = e;
    return new Proxy(e, {
        get: (e, n) => {
            if (n === `currentTarget`) return t;
            var r = Reflect.get(e, n);
            return typeof r == `function` ? r.bind(e) : r;
        },
    });
}
var zA = da(`externalEvent`),
    BA = yo(),
    VA = new Map(),
    HA = new Map(),
    UA = new Map();
BA.startListening({
    actionCreator: zA,
    effect: (e, t) => {
        var { handler: n, reactEvent: r } = e.payload;
        if (n != null) {
            var i = r.type,
                a = RA(r);
            UA.set(i, { handler: n, reactEvent: a });
            var o = VA.get(i);
            o !== void 0 && (cancelAnimationFrame(o), VA.delete(i));
            var { throttleDelay: s, throttledEvents: c } =
                    t.getState().eventSettings,
                l = c,
                u = l === `all` || l?.includes(i),
                d = HA.get(i);
            d === void 0 ||
                (typeof s == `number` && u) ||
                (clearTimeout(d), HA.delete(i));
            var f = () => {
                var e = UA.get(i);
                try {
                    if (!e) return;
                    var { handler: n, reactEvent: r } = e,
                        a = t.getState(),
                        o = {
                            activeCoordinate: yC(a),
                            activeDataKey: gC(a),
                            activeIndex: mC(a),
                            activeLabel: hC(a),
                            activeTooltipIndex: mC(a),
                            isTooltipActive: bC(a),
                        };
                    n && n(o, r);
                } finally {
                    (VA.delete(i), HA.delete(i), UA.delete(i));
                }
            };
            if (!u) f();
            else if (s === `raf`) {
                var p = requestAnimationFrame(f);
                VA.set(i, p);
            } else if (typeof s == `number`) {
                if (!HA.has(i)) {
                    f();
                    var m = setTimeout(f, s);
                    HA.set(i, m);
                }
            } else f();
        }
    },
});
var WA = R(
        [R([NS], (e) => e.tooltipItemPayloads), (e, t) => t, (e, t, n) => n],
        (e, t, n) => {
            if (t != null) {
                var r = e.find((e) => e.settings.graphicalItemId === n);
                if (r != null) {
                    var { getPosition: i } = r;
                    if (i != null) return i(t);
                }
            }
        },
    ),
    GA = da(`touchMove`),
    KA = yo(),
    qA = null,
    JA = null,
    YA = null,
    XA = null;
KA.startListening({
    actionCreator: GA,
    effect: (e, t) => {
        var n = e.payload;
        if (n.touches != null && n.touches.length !== 0) {
            XA = RA(n);
            var { throttleDelay: r, throttledEvents: i } =
                    t.getState().eventSettings,
                a = i === `all` || i.includes(`touchmove`);
            (qA !== null && (cancelAnimationFrame(qA), (qA = null)),
                JA === null ||
                    (typeof r == `number` && a) ||
                    (clearTimeout(JA), (JA = null)),
                (YA = Array.from(n.touches).map((e) =>
                    hA({
                        clientX: e.clientX,
                        clientY: e.clientY,
                        currentTarget: n.currentTarget,
                    }),
                )));
            var o = () => {
                if (XA != null) {
                    var e = t.getState(),
                        n = $x(e, e.tooltip.settings.shared);
                    if (n === `axis`) {
                        var r = YA?.[0];
                        if (r == null) {
                            ((qA = null), (JA = null));
                            return;
                        }
                        var i = pA(e, r);
                        i?.activeIndex != null &&
                            t.dispatch(
                                pS({
                                    activeIndex: i.activeIndex,
                                    activeDataKey: void 0,
                                    activeCoordinate: i.activeCoordinate,
                                }),
                            );
                    } else if (n === `item`) {
                        var a = XA.touches[0];
                        if (document.elementFromPoint == null || a == null)
                            return;
                        var o = document.elementFromPoint(a.clientX, a.clientY);
                        if (!o || !o.getAttribute) return;
                        var s = o.getAttribute(cs),
                            c =
                                o.getAttribute(`data-recharts-item-id`) ??
                                void 0,
                            l = qS(e).find((e) => e.id === c);
                        if (s == null || l == null || c == null) return;
                        var { dataKey: u } = l,
                            d = WA(e, s, c);
                        t.dispatch(
                            lS({
                                activeDataKey: u,
                                activeIndex: s,
                                activeCoordinate: d,
                                activeGraphicalItemId: c,
                            }),
                        );
                    }
                    ((qA = null), (JA = null));
                }
            };
            a
                ? r === `raf`
                    ? (qA = requestAnimationFrame(o))
                    : typeof r == `number` &&
                      JA === null &&
                      (o(),
                      (XA = null),
                      (JA = setTimeout(() => {
                          XA ? o() : ((JA = null), (qA = null));
                      }, r)))
                : o();
        }
    },
});
var ZA = {
        throttleDelay: `raf`,
        throttledEvents: [
            `mousemove`,
            `touchmove`,
            `pointermove`,
            `scroll`,
            `wheel`,
        ],
    },
    QA = Ma({
        name: `eventSettings`,
        initialState: ZA,
        reducers: {
            setEventSettings: (e, t) => {
                (t.payload.throttleDelay != null &&
                    (e.throttleDelay = t.payload.throttleDelay),
                    t.payload.throttledEvents != null &&
                        (e.throttledEvents = U(t.payload.throttledEvents)));
            },
        },
    }),
    { setEventSettings: $A } = QA.actions,
    ej = QA.reducer,
    tj = Or({
        brush: rO,
        cartesianAxis: YD,
        chartData: Hw,
        errorBars: Ek,
        eventSettings: ej,
        graphicalItems: jD,
        layout: Eo,
        legend: il,
        options: Fw,
        polarAxis: cD,
        polarOptions: AA,
        referenceElements: pO,
        renderedTicks: FO,
        rootProps: EA,
        tooltip: _S,
        zIndex: gw,
    }),
    nj = function (e) {
        var t =
            arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : `Chart`;
        return Sa({
            reducer: tj,
            preloadedState: e,
            middleware: (e) =>
                e({
                    serializableCheck: !1,
                    immutableCheck: ![`commonjs`, `es6`, `production`].includes(
                        `es6`,
                    ),
                }).concat([
                    _A.middleware,
                    yA.middleware,
                    PA.middleware,
                    BA.middleware,
                    KA.middleware,
                ]),
            enhancers: (e) => {
                var t = e;
                return (
                    typeof e == `function` && (t = e()),
                    t.concat(ba({ type: `raf` }))
                );
            },
            devTools: zl.devToolsEnabled && {
                serialize: { replacer: CA },
                name: `recharts-${t}`,
            },
        });
    };
function rj(e) {
    var { preloadedState: t, children: n, reduxStoreName: r } = e,
        i = Ss(),
        a = (0, j.useRef)(null);
    if (i) return n;
    a.current ??= nj(t, r);
    var o = Qn;
    return j.createElement(yl, { context: o, store: a.current }, n);
}
function ij(e) {
    var { layout: t, margin: n } = e,
        r = I(),
        i = Ss();
    return (
        (0, j.useEffect)(() => {
            i || (r(Co(t)), r(So(n)));
        }, [r, i, t, n]),
        null
    );
}
var aj = (0, j.memo)(ij, Sl);
function oj(e) {
    var t = I();
    return (
        (0, j.useEffect)(() => {
            t(DA(e));
        }, [t, e]),
        null
    );
}
var sj = (0, j.memo)((e) => {
    var t = I();
    return (
        (0, j.useEffect)(() => {
            t($A(e));
        }, [t, e]),
        null
    );
}, Sl);
function cj(e) {
    var { zIndex: t, isPanorama: n } = e,
        r = (0, j.useRef)(null),
        i = I();
    return (
        (0, j.useLayoutEffect)(
            () => (
                r.current &&
                    i(mw({ zIndex: t, element: r.current, isPanorama: n })),
                () => {
                    i(hw({ zIndex: t, isPanorama: n }));
                }
            ),
            [i, t, n],
        ),
        j.createElement(`g`, {
            tabIndex: -1,
            ref: r,
            className: `recharts-zIndex-layer_${t}`,
        })
    );
}
function lj(e) {
    var { children: t, isPanorama: n } = e,
        r = L(nw);
    if (!r || r.length === 0) return t;
    var i = r.filter((e) => e < 0),
        a = r.filter((e) => e > 0);
    return j.createElement(
        j.Fragment,
        null,
        i.map((e) => j.createElement(cj, { key: e, zIndex: e, isPanorama: n })),
        t,
        a.map((e) => j.createElement(cj, { key: e, zIndex: e, isPanorama: n })),
    );
}
var uj = [`children`];
function dj(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = fj(e, t);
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
function fj(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
function pj() {
    return (
        (pj = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        pj.apply(null, arguments)
    );
}
var mj = { width: `100%`, height: `100%`, display: `block` },
    hj = (0, j.forwardRef)((e, t) => {
        var n = Xs(),
            r = Zs(),
            i = Yl();
        if (!Oo(n) || !Oo(r)) return null;
        var { children: a, otherAttributes: o, title: s, desc: c } = e,
            l,
            u;
        return (
            o != null &&
                ((l =
                    typeof o.tabIndex == `number`
                        ? o.tabIndex
                        : i
                          ? 0
                          : void 0),
                (u =
                    typeof o.role == `string`
                        ? o.role
                        : i
                          ? `application`
                          : void 0)),
            j.createElement(
                Ie,
                pj({}, o, {
                    title: s,
                    desc: c,
                    role: u,
                    tabIndex: l,
                    width: n,
                    height: r,
                    style: mj,
                    ref: t,
                }),
                a,
            )
        );
    }),
    gj = (e) => {
        var { children: t } = e,
            n = L(ws);
        if (!n) return null;
        var { width: r, height: i, y: a, x: o } = n;
        return j.createElement(Ie, { width: r, height: i, x: o, y: a }, t);
    },
    _j = (0, j.forwardRef)((e, t) => {
        var { children: n } = e,
            r = dj(e, uj);
        return Ss()
            ? j.createElement(
                  gj,
                  null,
                  j.createElement(lj, { isPanorama: !0 }, n),
              )
            : j.createElement(
                  hj,
                  pj({ ref: t }, r),
                  j.createElement(lj, { isPanorama: !1 }, n),
              );
    });
function vj() {
    var e = I(),
        [t, n] = (0, j.useState)(null),
        r = L(is);
    return (
        (0, j.useEffect)(() => {
            if (t != null) {
                var n = t.getBoundingClientRect().width / t.offsetWidth;
                B(n) && n !== r && e(To(n));
            }
        }, [t, e, r]),
        n
    );
}
function yj(e, t) {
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
function bj(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? yj(Object(n), !0).forEach(function (t) {
                  xj(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : yj(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function xj(e, t, n) {
    return (
        (t = Sj(t)) in e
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
function Sj(e) {
    var t = Cj(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Cj(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
function wj() {
    return (
        (wj = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        wj.apply(null, arguments)
    );
}
var Tj = () => ($w(), null);
function Ej(e) {
    if (typeof e == `number`) return e;
    if (typeof e == `string`) {
        var t = parseFloat(e);
        if (!Number.isNaN(t)) return t;
    }
    return 0;
}
var Dj = (0, j.forwardRef)((e, t) => {
        var n = (0, j.useRef)(null),
            [r, i] = (0, j.useState)({
                containerWidth: Ej(e.style?.width),
                containerHeight: Ej(e.style?.height),
            }),
            a = (0, j.useCallback)((e, t) => {
                i((n) => {
                    var r = Math.round(e),
                        i = Math.round(t);
                    return n.containerWidth === r && n.containerHeight === i
                        ? n
                        : { containerWidth: r, containerHeight: i };
                });
            }, []),
            o = (0, j.useCallback)(
                (e) => {
                    if (
                        (typeof t == `function` && t(e),
                        e != null && typeof ResizeObserver < `u`)
                    ) {
                        var { width: r, height: i } = e.getBoundingClientRect();
                        a(r, i);
                        var o = new ResizeObserver((e) => {
                            var t = e[0];
                            if (t != null) {
                                var { width: n, height: r } = t.contentRect;
                                a(n, r);
                            }
                        });
                        (o.observe(e), (n.current = o));
                    }
                },
                [t, a],
            );
        return (
            (0, j.useEffect)(
                () => () => {
                    n.current?.disconnect();
                },
                [a],
            ),
            j.createElement(
                j.Fragment,
                null,
                j.createElement(nc, {
                    width: r.containerWidth,
                    height: r.containerHeight,
                }),
                j.createElement(`div`, wj({ ref: o }, e)),
            )
        );
    }),
    Oj = (0, j.forwardRef)((e, t) => {
        var { width: n, height: r } = e,
            [i, a] = (0, j.useState)({
                containerWidth: Ej(n),
                containerHeight: Ej(r),
            }),
            o = (0, j.useCallback)((e, t) => {
                a((n) => {
                    var r = Math.round(e),
                        i = Math.round(t);
                    return n.containerWidth === r && n.containerHeight === i
                        ? n
                        : { containerWidth: r, containerHeight: i };
                });
            }, []),
            s = (0, j.useCallback)(
                (e) => {
                    if ((typeof t == `function` && t(e), e != null)) {
                        var { width: n, height: r } = e.getBoundingClientRect();
                        o(n, r);
                    }
                },
                [t, o],
            );
        return j.createElement(
            j.Fragment,
            null,
            j.createElement(nc, {
                width: i.containerWidth,
                height: i.containerHeight,
            }),
            j.createElement(`div`, wj({ ref: s }, e)),
        );
    }),
    kj = (0, j.forwardRef)((e, t) => {
        var { width: n, height: r } = e;
        return j.createElement(
            j.Fragment,
            null,
            j.createElement(nc, { width: n, height: r }),
            j.createElement(`div`, wj({ ref: t }, e)),
        );
    }),
    Aj = (0, j.forwardRef)((e, t) => {
        var { width: n, height: r } = e;
        return typeof n == `string` || typeof r == `string`
            ? j.createElement(Oj, wj({}, e, { ref: t }))
            : typeof n == `number` && typeof r == `number`
              ? j.createElement(kj, wj({}, e, { width: n, height: r, ref: t }))
              : j.createElement(
                    j.Fragment,
                    null,
                    j.createElement(nc, { width: n, height: r }),
                    j.createElement(`div`, wj({ ref: t }, e)),
                );
    });
function jj(e) {
    return e ? Dj : Aj;
}
var Mj = (0, j.forwardRef)((e, t) => {
        var {
                children: n,
                className: r,
                height: i,
                onClick: a,
                onContextMenu: o,
                onDoubleClick: s,
                onMouseDown: c,
                onMouseEnter: l,
                onMouseLeave: u,
                onMouseMove: d,
                onMouseUp: f,
                onTouchEnd: p,
                onTouchMove: m,
                onTouchStart: h,
                style: g,
                width: _,
                responsive: v,
                dispatchTouchEvents: y = !0,
            } = e,
            b = (0, j.useRef)(null),
            x = I(),
            [C, w] = (0, j.useState)(null),
            [T, E] = (0, j.useState)(null),
            D = vj(),
            O = Us(),
            k = O?.width > 0 ? O.width : _,
            ee = O?.height > 0 ? O.height : i,
            te = (0, j.useCallback)(
                (e) => {
                    (D(e),
                        typeof t == `function` && t(e),
                        w(e),
                        E(e),
                        e != null && (b.current = e));
                },
                [D, t, w, E],
            ),
            ne = (0, j.useCallback)(
                (e) => {
                    (x(gA(e)), x(zA({ handler: a, reactEvent: e })));
                },
                [x, a],
            ),
            A = (0, j.useCallback)(
                (e) => {
                    (x(vA(e)), x(zA({ handler: l, reactEvent: e })));
                },
                [x, l],
            ),
            re = (0, j.useCallback)(
                (e) => {
                    (x(dS()), x(zA({ handler: u, reactEvent: e })));
                },
                [x, u],
            ),
            ie = (0, j.useCallback)(
                (e) => {
                    (x(vA(e)), x(zA({ handler: d, reactEvent: e })));
                },
                [x, d],
            ),
            ae = (0, j.useCallback)(() => {
                x(MA());
            }, [x]),
            oe = (0, j.useCallback)(() => {
                x(NA());
            }, [x]),
            se = (0, j.useCallback)(
                (e) => {
                    x(jA(e.key));
                },
                [x],
            ),
            ce = (0, j.useCallback)(
                (e) => {
                    x(zA({ handler: o, reactEvent: e }));
                },
                [x, o],
            ),
            le = (0, j.useCallback)(
                (e) => {
                    x(zA({ handler: s, reactEvent: e }));
                },
                [x, s],
            ),
            ue = (0, j.useCallback)(
                (e) => {
                    x(zA({ handler: c, reactEvent: e }));
                },
                [x, c],
            ),
            de = (0, j.useCallback)(
                (e) => {
                    x(zA({ handler: f, reactEvent: e }));
                },
                [x, f],
            ),
            fe = (0, j.useCallback)(
                (e) => {
                    x(zA({ handler: h, reactEvent: e }));
                },
                [x, h],
            ),
            pe = (0, j.useCallback)(
                (e) => {
                    (y && x(GA(e)), x(zA({ handler: m, reactEvent: e })));
                },
                [x, y, m],
            ),
            me = (0, j.useCallback)(
                (e) => {
                    x(zA({ handler: p, reactEvent: e }));
                },
                [x, p],
            ),
            he = jj(v);
        return j.createElement(
            Dw.Provider,
            { value: C },
            j.createElement(
                He.Provider,
                { value: T },
                j.createElement(
                    he,
                    {
                        width: k ?? g?.width,
                        height: ee ?? g?.height,
                        className: S(`recharts-wrapper`, r),
                        style: bj(
                            {
                                position: `relative`,
                                cursor: `default`,
                                width: k,
                                height: ee,
                            },
                            g,
                        ),
                        onClick: ne,
                        onContextMenu: ce,
                        onDoubleClick: le,
                        onFocus: ae,
                        onBlur: oe,
                        onKeyDown: se,
                        onMouseDown: ue,
                        onMouseEnter: A,
                        onMouseLeave: re,
                        onMouseMove: ie,
                        onMouseUp: de,
                        onTouchEnd: me,
                        onTouchMove: pe,
                        onTouchStart: fe,
                        ref: te,
                    },
                    j.createElement(Tj, null),
                    n,
                ),
            ),
        );
    }),
    Nj = [
        `width`,
        `height`,
        `responsive`,
        `children`,
        `className`,
        `style`,
        `compact`,
        `title`,
        `desc`,
    ];
function Pj(e, t) {
    if (e == null) return {};
    var n,
        r,
        i = Fj(e, t);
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
function Fj(e, t) {
    if (e == null) return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) continue;
            n[r] = e[r];
        }
    return n;
}
var Ij = (0, j.forwardRef)((e, t) => {
    var {
            width: n,
            height: r,
            responsive: i,
            children: a,
            className: o,
            style: s,
            compact: c,
            title: l,
            desc: u,
        } = e,
        d = Oe(Pj(e, Nj));
    return c
        ? j.createElement(
              j.Fragment,
              null,
              j.createElement(nc, { width: n, height: r }),
              j.createElement(_j, { otherAttributes: d, title: l, desc: u }, a),
          )
        : j.createElement(
              Mj,
              {
                  className: o,
                  style: s,
                  width: n,
                  height: r,
                  responsive: i ?? !1,
                  onClick: e.onClick,
                  onMouseLeave: e.onMouseLeave,
                  onMouseEnter: e.onMouseEnter,
                  onMouseMove: e.onMouseMove,
                  onMouseDown: e.onMouseDown,
                  onMouseUp: e.onMouseUp,
                  onContextMenu: e.onContextMenu,
                  onDoubleClick: e.onDoubleClick,
                  onTouchStart: e.onTouchStart,
                  onTouchMove: e.onTouchMove,
                  onTouchEnd: e.onTouchEnd,
              },
              j.createElement(
                  _j,
                  { otherAttributes: d, title: l, desc: u, ref: t },
                  j.createElement(hO, null, a),
              ),
          );
});
function Lj() {
    return (
        (Lj = Object.assign
            ? Object.assign.bind()
            : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                      var n = arguments[t];
                      for (var r in n)
                          ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
                  }
                  return e;
              }),
        Lj.apply(null, arguments)
    );
}
function Rj(e, t) {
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
function zj(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2
            ? Rj(Object(n), !0).forEach(function (t) {
                  Bj(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : Rj(Object(n)).forEach(function (t) {
                    Object.defineProperty(
                        e,
                        t,
                        Object.getOwnPropertyDescriptor(n, t),
                    );
                });
    }
    return e;
}
function Bj(e, t, n) {
    return (
        (t = Vj(t)) in e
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
function Vj(e) {
    var t = Hj(e, `string`);
    return typeof t == `symbol` ? t : t + ``;
}
function Hj(e, t) {
    if (typeof e != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
}
var Uj = zj(
        {
            accessibilityLayer: !0,
            barCategoryGap: `10%`,
            barGap: 4,
            layout: `horizontal`,
            margin: { top: 5, right: 5, bottom: 5, left: 5 },
            responsive: !1,
            reverseStackOrder: !1,
            stackOffset: `none`,
            syncMethod: `index`,
        },
        ZA,
    ),
    Wj = (0, j.forwardRef)(function (e, t) {
        var n = Xn(e.categoricalChartProps, Uj),
            {
                chartName: r,
                defaultTooltipEventType: i,
                validateTooltipEventTypes: a,
                tooltipPayloadSearcher: o,
                categoricalChartProps: s,
            } = e,
            c = {
                chartName: r,
                defaultTooltipEventType: i,
                validateTooltipEventTypes: a,
                tooltipPayloadSearcher: o,
                eventEmitter: void 0,
            };
        return j.createElement(
            rj,
            { preloadedState: { options: c }, reduxStoreName: s.id ?? r },
            j.createElement($D, { chartData: s.data }),
            j.createElement(aj, { layout: n.layout, margin: n.margin }),
            j.createElement(sj, {
                throttleDelay: n.throttleDelay,
                throttledEvents: n.throttledEvents,
            }),
            j.createElement(oj, {
                baseValue: n.baseValue,
                accessibilityLayer: n.accessibilityLayer,
                barCategoryGap: n.barCategoryGap,
                maxBarSize: n.maxBarSize,
                stackOffset: n.stackOffset,
                barGap: n.barGap,
                barSize: n.barSize,
                syncId: n.syncId,
                syncMethod: n.syncMethod,
                className: n.className,
                reverseStackOrder: n.reverseStackOrder,
            }),
            j.createElement(Ij, Lj({}, n, { ref: t })),
        );
    }),
    Gj = v(),
    $ = b(),
    Kj = { light: ``, dark: `.dark` },
    qj = { width: 320, height: 200 },
    Jj = j.createContext(null);
function Yj() {
    let e = j.useContext(Jj);
    if (!e) throw Error(`useChart must be used within a <ChartContainer />`);
    return e;
}
function Xj(e) {
    let t = (0, Gj.c)(29),
        n,
        r,
        i,
        a,
        o,
        s;
    t[0] === e
        ? ((n = t[1]),
          (r = t[2]),
          (i = t[3]),
          (a = t[4]),
          (o = t[5]),
          (s = t[6]))
        : (({
              id: a,
              className: r,
              children: n,
              config: i,
              initialDimension: s,
              ...o
          } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a),
          (t[5] = o),
          (t[6] = s));
    let c = s === void 0 ? qj : s,
        l = j.useId(),
        u;
    t[7] !== a || t[8] !== l
        ? ((u = a ?? l.replace(/:/g, ``)), (t[7] = a), (t[8] = l), (t[9] = u))
        : (u = t[9]);
    let d = `chart-${u}`,
        f;
    t[10] === i ? (f = t[11]) : ((f = { config: i }), (t[10] = i), (t[11] = f));
    let p;
    t[12] === r
        ? (p = t[13])
        : ((p = C(
              `flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden`,
              r,
          )),
          (t[12] = r),
          (t[13] = p));
    let m;
    t[14] !== d || t[15] !== i
        ? ((m = (0, $.jsx)(Zj, { id: d, config: i })),
          (t[14] = d),
          (t[15] = i),
          (t[16] = m))
        : (m = t[16]);
    let h;
    t[17] !== n || t[18] !== c
        ? ((h = (0, $.jsx)(Gs, { initialDimension: c, children: n })),
          (t[17] = n),
          (t[18] = c),
          (t[19] = h))
        : (h = t[19]);
    let g;
    t[20] !== d || t[21] !== o || t[22] !== p || t[23] !== m || t[24] !== h
        ? ((g = (0, $.jsxs)(`div`, {
              'data-slot': `chart`,
              'data-chart': d,
              className: p,
              ...o,
              children: [m, h],
          })),
          (t[20] = d),
          (t[21] = o),
          (t[22] = p),
          (t[23] = m),
          (t[24] = h),
          (t[25] = g))
        : (g = t[25]);
    let _;
    return (
        t[26] !== f || t[27] !== g
            ? ((_ = (0, $.jsx)(Jj.Provider, { value: f, children: g })),
              (t[26] = f),
              (t[27] = g),
              (t[28] = _))
            : (_ = t[28]),
        _
    );
}
var Zj = (e) => {
        let t = (0, Gj.c)(8),
            { id: n, config: r } = e,
            i;
        t[0] === r
            ? (i = t[1])
            : ((i = Object.entries(r).filter(nM)), (t[0] = r), (t[1] = i));
        let a = i;
        if (!a.length) return null;
        let o;
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((o = Object.entries(Kj)), (t[2] = o))
            : (o = t[2]);
        let s;
        t[3] !== a || t[4] !== n
            ? ((s = o.map((e) => {
                  let [t, r] = e;
                  return `
${r} [data-chart=${n}] {
${a.map((e) => {
    let [n, r] = e,
        i = r.theme?.[t] ?? r.color;
    return i ? `  --color-${n}: ${i};` : null;
}).join(`
`)}
}
`;
              })),
              (t[3] = a),
              (t[4] = n),
              (t[5] = s))
            : (s = t[5]);
        let c = s.join(`
`),
            l;
        return (
            t[6] === c
                ? (l = t[7])
                : ((l = (0, $.jsx)(`style`, {
                      dangerouslySetInnerHTML: { __html: c },
                  })),
                  (t[6] = c),
                  (t[7] = l)),
            l
        );
    },
    Qj = uT;
function $j(e) {
    let t = (0, Gj.c)(45),
        {
            active: n,
            payload: r,
            className: i,
            indicator: a,
            hideLabel: o,
            hideIndicator: s,
            label: c,
            labelFormatter: l,
            labelClassName: u,
            formatter: d,
            color: f,
            nameKey: p,
            labelKey: m,
        } = e,
        h = a === void 0 ? `dot` : a,
        g = o !== void 0 && o,
        _ = s !== void 0 && s,
        { config: v } = Yj(),
        y;
    bb0: {
        if (g || !r?.length) {
            y = null;
            break bb0;
        }
        let [e] = r,
            n = `${m ?? e?.dataKey ?? e?.name ?? `value`}`,
            i;
        t[0] !== v || t[1] !== e || t[2] !== n
            ? ((i = tM(v, e, n)),
              (t[0] = v),
              (t[1] = e),
              (t[2] = n),
              (t[3] = i))
            : (i = t[3]);
        let a = !m && typeof c == `string` ? (v[c]?.label ?? c) : i?.label;
        if (l) {
            let e;
            t[4] === u
                ? (e = t[5])
                : ((e = C(`font-medium`, u)), (t[4] = u), (t[5] = e));
            let n;
            t[6] !== l || t[7] !== r || t[8] !== a
                ? ((n = l(a, r)),
                  (t[6] = l),
                  (t[7] = r),
                  (t[8] = a),
                  (t[9] = n))
                : (n = t[9]);
            let i;
            (t[10] !== e || t[11] !== n
                ? ((i = (0, $.jsx)(`div`, { className: e, children: n })),
                  (t[10] = e),
                  (t[11] = n),
                  (t[12] = i))
                : (i = t[12]),
                (y = i));
            break bb0;
        }
        if (!a) {
            y = null;
            break bb0;
        }
        let o;
        t[13] === u
            ? (o = t[14])
            : ((o = C(`font-medium`, u)), (t[13] = u), (t[14] = o));
        let s;
        (t[15] !== o || t[16] !== a
            ? ((s = (0, $.jsx)(`div`, { className: o, children: a })),
              (t[15] = o),
              (t[16] = a),
              (t[17] = s))
            : (s = t[17]),
            (y = s));
    }
    let b = y;
    if (!n || !r?.length) return null;
    let x = r.length === 1 && h !== `dot`,
        S;
    t[18] === i
        ? (S = t[19])
        : ((S = C(
              `grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl`,
              i,
          )),
          (t[18] = i),
          (t[19] = S));
    let w = x ? null : b,
        T;
    if (
        t[20] !== f ||
        t[21] !== v ||
        t[22] !== d ||
        t[23] !== _ ||
        t[24] !== h ||
        t[25] !== p ||
        t[26] !== x ||
        t[27] !== r ||
        t[28] !== b
    ) {
        let e;
        (t[30] !== f ||
        t[31] !== v ||
        t[32] !== d ||
        t[33] !== _ ||
        t[34] !== h ||
        t[35] !== p ||
        t[36] !== x ||
        t[37] !== b
            ? ((e = (e, t) => {
                  let n = `${p ?? e.name ?? e.dataKey ?? `value`}`,
                      r = tM(v, e, n),
                      i = f ?? e.payload?.fill ?? e.color;
                  return (0, $.jsx)(
                      `div`,
                      {
                          className: C(
                              `flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground`,
                              h === `dot` && `items-center`,
                          ),
                          children:
                              d && e?.value !== void 0 && e.name
                                  ? d(e.value, e.name, e, t, e.payload)
                                  : (0, $.jsxs)($.Fragment, {
                                        children: [
                                            r?.icon
                                                ? (0, $.jsx)(r.icon, {})
                                                : !_ &&
                                                  (0, $.jsx)(`div`, {
                                                      className: C(
                                                          `shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)`,
                                                          {
                                                              'h-2.5 w-2.5':
                                                                  h === `dot`,
                                                              'w-1':
                                                                  h === `line`,
                                                              'w-0 border-[1.5px] border-dashed bg-transparent':
                                                                  h ===
                                                                  `dashed`,
                                                              'my-0.5':
                                                                  x &&
                                                                  h ===
                                                                      `dashed`,
                                                          },
                                                      ),
                                                      style: {
                                                          '--color-bg': i,
                                                          '--color-border': i,
                                                      },
                                                  }),
                                            (0, $.jsxs)(`div`, {
                                                className: C(
                                                    `flex flex-1 justify-between leading-none`,
                                                    x
                                                        ? `items-end`
                                                        : `items-center`,
                                                ),
                                                children: [
                                                    (0, $.jsxs)(`div`, {
                                                        className: `grid gap-1.5`,
                                                        children: [
                                                            x ? b : null,
                                                            (0, $.jsx)(`span`, {
                                                                className: `text-muted-foreground`,
                                                                children:
                                                                    r?.label ??
                                                                    e.name,
                                                            }),
                                                        ],
                                                    }),
                                                    e.value != null &&
                                                        (0, $.jsx)(`span`, {
                                                            className: `font-mono font-medium text-foreground tabular-nums`,
                                                            children:
                                                                typeof e.value ==
                                                                `number`
                                                                    ? e.value.toLocaleString()
                                                                    : String(
                                                                          e.value,
                                                                      ),
                                                        }),
                                                ],
                                            }),
                                        ],
                                    }),
                      },
                      t,
                  );
              }),
              (t[30] = f),
              (t[31] = v),
              (t[32] = d),
              (t[33] = _),
              (t[34] = h),
              (t[35] = p),
              (t[36] = x),
              (t[37] = b),
              (t[38] = e))
            : (e = t[38]),
            (T = r.filter(eM).map(e)),
            (t[20] = f),
            (t[21] = v),
            (t[22] = d),
            (t[23] = _),
            (t[24] = h),
            (t[25] = p),
            (t[26] = x),
            (t[27] = r),
            (t[28] = b),
            (t[29] = T));
    } else T = t[29];
    let E;
    t[39] === T
        ? (E = t[40])
        : ((E = (0, $.jsx)(`div`, { className: `grid gap-1.5`, children: T })),
          (t[39] = T),
          (t[40] = E));
    let D;
    return (
        t[41] !== S || t[42] !== w || t[43] !== E
            ? ((D = (0, $.jsxs)(`div`, { className: S, children: [w, E] })),
              (t[41] = S),
              (t[42] = w),
              (t[43] = E),
              (t[44] = D))
            : (D = t[44]),
        D
    );
}
function eM(e) {
    return e.type !== `none`;
}
function tM(e, t, n) {
    if (typeof t != `object` || !t) return;
    let r =
            `payload` in t && typeof t.payload == `object` && t.payload !== null
                ? t.payload
                : void 0,
        i = n;
    return (
        n in t && typeof t[n] == `string`
            ? (i = t[n])
            : r && n in r && typeof r[n] == `string` && (i = r[n]),
        i in e ? e[i] : e[n]
    );
}
function nM(e) {
    let [, t] = e;
    return t.theme ?? t.color;
}
export {
    Qs as $,
    Jx as A,
    vt as At,
    Lf as B,
    ke as Bt,
    _w as C,
    P as Ct,
    uS as D,
    N as Dt,
    mC as E,
    Rn as Et,
    cp as F,
    Pt as Ft,
    jd as G,
    Df as H,
    op as I,
    Ve as It,
    ku as J,
    sd as K,
    Rf as L,
    Ae as Lt,
    kb as M,
    St as Mt,
    qx as N,
    Dt as Nt,
    fS as O,
    Ft as Ot,
    ob as P,
    kt as Pt,
    $s as Q,
    kf as R,
    je as Rt,
    Nw as S,
    F as St,
    gC as T,
    Bn as Tt,
    pf as U,
    Af as V,
    cf as W,
    Sl as X,
    uu as Y,
    H as Z,
    vD as _,
    Hn as _t,
    fA as a,
    Wo as at,
    ZE as b,
    In as bt,
    Ak as c,
    $o as ct,
    xk as d,
    zo as dt,
    Ss as et,
    QD as f,
    B as ft,
    yD as g,
    Xn as gt,
    CD as h,
    L as ht,
    Wj as i,
    Go as it,
    Hx as j,
    xt as jt,
    lS as k,
    _t as kt,
    Ok as l,
    Po as lt,
    MD as m,
    I as mt,
    Qj as n,
    V as nt,
    Zk as o,
    Uo as ot,
    ZD as p,
    R as pt,
    od as q,
    $j as r,
    Zo as rt,
    kk as s,
    Ho as st,
    Xj as t,
    bs as tt,
    Dk as u,
    Io as ut,
    gD as v,
    Wn as vt,
    RC as w,
    On as wt,
    nD as x,
    kn as xt,
    _D as y,
    Pn as yt,
    Of as z,
    Oe as zt,
};
