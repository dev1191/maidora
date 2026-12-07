import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { t as a } from './check-DWr137Dt.js';
import { t as o } from './chevron-down-BjuDdqj6.js';
import { Tn as s, kn as c } from './app-vZQhOQgb.js';
import { t as l } from './dist-BogNzeK9.js';
import { t as u } from './button-CA1PmE-k.js';
import { t as d } from './utils-eYyV2iIu.js';
import { t as f } from './label-DpFyToQa.js';
var p = e(n(), 1),
    m = t(),
    h = r();
function g(e) {
    let t = (0, m.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = d(
              `group/input-group relative flex h-9 w-full min-w-0 items-center rounded-md border border-input shadow-xs transition-[color,box-shadow] outline-none has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=inline-end]]:[&>input]:pr-2 has-[>[data-align=inline-start]]:[&>input]:pl-2 has-[>textarea]:h-auto dark:bg-input/30 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, h.jsx)(`div`, {
                  'data-slot': `input-group`,
                  role: `group`,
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
var _ = l(
    `flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4`,
    {
        variants: {
            align: {
                'inline-start': `order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]`,
                'inline-end': `order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]`,
                'block-start': `order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3`,
                'block-end': `order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3`,
            },
        },
        defaultVariants: { align: `inline-start` },
    },
);
function v(e) {
    let t = (0, m.c)(11),
        n,
        r,
        i;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]))
        : (({ className: n, align: i, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i));
    let a = i === void 0 ? `inline-start` : i,
        o;
    t[4] !== a || t[5] !== n
        ? ((o = d(_({ align: a }), n)), (t[4] = a), (t[5] = n), (t[6] = o))
        : (o = t[6]);
    let s;
    return (
        t[7] !== a || t[8] !== r || t[9] !== o
            ? ((s = (0, h.jsx)(`div`, {
                  role: `group`,
                  'data-slot': `input-group-addon`,
                  'data-align': a,
                  className: o,
                  onClick: y,
                  ...r,
              })),
              (t[7] = a),
              (t[8] = r),
              (t[9] = o),
              (t[10] = s))
            : (s = t[10]),
        s
    );
}
function y(e) {
    e.target.closest(`button`) ||
        e.currentTarget.parentElement?.querySelector(`input`)?.focus();
}
var b = l(`flex items-center gap-2 text-sm shadow-none`, {
    variants: {
        size: {
            xs: `h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5`,
            sm: `h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5`,
            'icon-xs': `size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0`,
            'icon-sm': `size-8 p-0 has-[>svg]:p-0`,
        },
    },
    defaultVariants: { size: `xs` },
});
function x(e) {
    let t = (0, m.c)(15),
        n,
        r,
        i,
        a,
        o;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
        : (({ className: n, type: i, variant: a, size: o, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a),
          (t[5] = o));
    let s = i === void 0 ? `button` : i,
        c = a === void 0 ? `ghost` : a,
        l = o === void 0 ? `xs` : o,
        f;
    t[6] !== n || t[7] !== l
        ? ((f = d(b({ size: l }), n)), (t[6] = n), (t[7] = l), (t[8] = f))
        : (f = t[8]);
    let p;
    return (
        t[9] !== r || t[10] !== l || t[11] !== f || t[12] !== s || t[13] !== c
            ? ((p = (0, h.jsx)(u, {
                  type: s,
                  'data-size': l,
                  variant: c,
                  className: f,
                  ...r,
              })),
              (t[9] = r),
              (t[10] = l),
              (t[11] = f),
              (t[12] = s),
              (t[13] = c),
              (t[14] = p))
            : (p = t[14]),
        p
    );
}
function S(e) {
    let t = (0, m.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = d(
              `flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, h.jsx)(s, {
                  'data-slot': `input-group-control`,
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
var C = p.createContext(null);
function w() {
    let e = p.useContext(C);
    if (!e) throw Error(`Combobox components must be used within <Combobox>.`);
    return e;
}
function T(e) {
    let t = (0, m.c)(32),
        {
            value: n,
            displayValue: r,
            defaultValue: i,
            onValueChange: a,
            open: o,
            onOpenChange: s,
            disabled: c,
            className: l,
            children: u,
        } = e,
        f = i === void 0 ? `` : i,
        g = c !== void 0 && c,
        [_, v] = p.useState(f),
        [y, b] = p.useState(!1),
        [x, S] = p.useState(r ?? n ?? f),
        w = p.useRef(null),
        T = n !== void 0,
        E = T ? n : _,
        D = o !== void 0,
        O = D ? o : y,
        k,
        A;
    (t[0] !== r || t[1] !== O || t[2] !== E
        ? ((k = () => {
              O || S(r ?? E);
          }),
          (A = [r, O, E]),
          (t[0] = r),
          (t[1] = O),
          (t[2] = E),
          (t[3] = k),
          (t[4] = A))
        : ((k = t[3]), (A = t[4])),
        p.useEffect(k, A));
    let j;
    t[5] !== D || t[6] !== s || t[7] !== O
        ? ((j = (e) => {
              let t = typeof e == `function` ? e(O) : e;
              (D || b(t), s?.(t));
          }),
          (t[5] = D),
          (t[6] = s),
          (t[7] = O),
          (t[8] = j))
        : (j = t[8]);
    let M = j,
        N;
    t[9] !== T || t[10] !== a || t[11] !== M
        ? ((N = (e, t) => {
              (T || v(e), a?.(e), S(t ?? e), M(!1));
          }),
          (t[9] = T),
          (t[10] = a),
          (t[11] = M),
          (t[12] = N))
        : (N = t[12]);
    let P = N,
        F,
        I;
    (t[13] !== O || t[14] !== M
        ? ((F = () => {
              if (!O) return;
              let e = function (e) {
                  w.current && !w.current.contains(e.target) && M(!1);
              };
              return (
                  document.addEventListener(`mousedown`, e),
                  () => {
                      document.removeEventListener(`mousedown`, e);
                  }
              );
          }),
          (I = [O, M]),
          (t[13] = O),
          (t[14] = M),
          (t[15] = F),
          (t[16] = I))
        : ((F = t[15]), (I = t[16])),
        p.useEffect(F, I));
    let L;
    t[17] !== g ||
    t[18] !== P ||
    t[19] !== O ||
    t[20] !== x ||
    t[21] !== M ||
    t[22] !== E
        ? ((L = {
              open: O,
              setOpen: M,
              value: E,
              onSelectValue: P,
              query: x,
              setQuery: S,
              disabled: g,
              containerRef: w,
          }),
          (t[17] = g),
          (t[18] = P),
          (t[19] = O),
          (t[20] = x),
          (t[21] = M),
          (t[22] = E),
          (t[23] = L))
        : (L = t[23]);
    let R;
    t[24] === l
        ? (R = t[25])
        : ((R = d(`relative w-full`, l)), (t[24] = l), (t[25] = R));
    let z;
    t[26] !== u || t[27] !== R
        ? ((z = (0, h.jsx)(`div`, { ref: w, className: R, children: u })),
          (t[26] = u),
          (t[27] = R),
          (t[28] = z))
        : (z = t[28]);
    let B;
    return (
        t[29] !== z || t[30] !== L
            ? ((B = (0, h.jsx)(C.Provider, { value: L, children: z })),
              (t[29] = z),
              (t[30] = L),
              (t[31] = B))
            : (B = t[31]),
        B
    );
}
function E(e) {
    let t = (0, m.c)(49),
        n,
        r,
        i,
        a,
        s,
        l,
        u,
        f;
    t[0] === e
        ? ((n = t[1]),
          (r = t[2]),
          (i = t[3]),
          (a = t[4]),
          (s = t[5]),
          (l = t[6]),
          (u = t[7]),
          (f = t[8]))
        : (({
              className: n,
              disabled: l,
              showTrigger: u,
              showClear: f,
              onChange: r,
              onFocus: i,
              onKeyDown: a,
              ...s
          } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = a),
          (t[5] = s),
          (t[6] = l),
          (t[7] = u),
          (t[8] = f));
    let p = l !== void 0 && l,
        _ = u === void 0 || u,
        y = f !== void 0 && f,
        {
            open: b,
            setOpen: C,
            value: T,
            onSelectValue: E,
            query: O,
            setQuery: k,
            disabled: A,
        } = w(),
        j = p || A,
        M;
    t[9] === n
        ? (M = t[10])
        : ((M = d(`h-10 rounded-[10px]`, n)), (t[9] = n), (t[10] = M));
    let N;
    t[11] !== j || t[12] !== i || t[13] !== C
        ? ((N = (e) => {
              (j || C(!0), i?.(e));
          }),
          (t[11] = j),
          (t[12] = i),
          (t[13] = C),
          (t[14] = N))
        : (N = t[14]);
    let P;
    t[15] !== r || t[16] !== b || t[17] !== C || t[18] !== k
        ? ((P = (e) => {
              (k(e.target.value), b || C(!0), r?.(e));
          }),
          (t[15] = r),
          (t[16] = b),
          (t[17] = C),
          (t[18] = k),
          (t[19] = P))
        : (P = t[19]);
    let F;
    t[20] !== a || t[21] !== C
        ? ((F = (e) => {
              (e.key === `Escape` && C(!1), a?.(e));
          }),
          (t[20] = a),
          (t[21] = C),
          (t[22] = F))
        : (F = t[22]);
    let I;
    t[23] !== j ||
    t[24] !== b ||
    t[25] !== s ||
    t[26] !== O ||
    t[27] !== N ||
    t[28] !== P ||
    t[29] !== F
        ? ((I = (0, h.jsx)(S, {
              role: `combobox`,
              'aria-expanded': b,
              'aria-autocomplete': `list`,
              disabled: j,
              value: O,
              onFocus: N,
              onChange: P,
              onKeyDown: F,
              ...s,
          })),
          (t[23] = j),
          (t[24] = b),
          (t[25] = s),
          (t[26] = O),
          (t[27] = N),
          (t[28] = P),
          (t[29] = F),
          (t[30] = I))
        : (I = t[30]);
    let L;
    t[31] !== j ||
    t[32] !== E ||
    t[33] !== O ||
    t[34] !== k ||
    t[35] !== y ||
    t[36] !== T
        ? ((L =
              y &&
              (O.length > 0 || T.length > 0) &&
              (0, h.jsx)(x, {
                  size: `icon-xs`,
                  variant: `ghost`,
                  'aria-label': `Clear selection`,
                  disabled: j,
                  onClick: () => {
                      (E(``, ``), k(``));
                  },
                  children: (0, h.jsx)(c, { className: `size-3.5` }),
              })),
          (t[31] = j),
          (t[32] = E),
          (t[33] = O),
          (t[34] = k),
          (t[35] = y),
          (t[36] = T),
          (t[37] = L))
        : (L = t[37]);
    let R;
    t[38] !== j || t[39] !== C || t[40] !== _
        ? ((R =
              _ &&
              (0, h.jsx)(x, {
                  size: `icon-xs`,
                  variant: `ghost`,
                  'aria-label': `Toggle options`,
                  disabled: j,
                  onClick: () => C(D),
                  children: (0, h.jsx)(o, {
                      className: `size-4 text-muted-foreground`,
                  }),
              })),
          (t[38] = j),
          (t[39] = C),
          (t[40] = _),
          (t[41] = R))
        : (R = t[41]);
    let z;
    t[42] !== R || t[43] !== L
        ? ((z = (0, h.jsxs)(v, { align: `inline-end`, children: [L, R] })),
          (t[42] = R),
          (t[43] = L),
          (t[44] = z))
        : (z = t[44]);
    let B;
    return (
        t[45] !== z || t[46] !== M || t[47] !== I
            ? ((B = (0, h.jsxs)(g, { className: M, children: [I, z] })),
              (t[45] = z),
              (t[46] = M),
              (t[47] = I),
              (t[48] = B))
            : (B = t[48]),
        B
    );
}
function D(e) {
    return !e;
}
function O(e) {
    let t = (0, m.c)(10),
        n,
        r,
        i;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]))
        : (({ className: r, children: n, ...i } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i));
    let { open: a } = w();
    if (!a) return null;
    let o;
    t[4] === r
        ? (o = t[5])
        : ((o = d(
              `absolute top-full right-0 left-0 z-50 mt-1.5 max-h-72 overflow-y-auto rounded-[10px] border border-border bg-popover p-1 text-popover-foreground shadow-md`,
              r,
          )),
          (t[4] = r),
          (t[5] = o));
    let s;
    return (
        t[6] !== n || t[7] !== i || t[8] !== o
            ? ((s = (0, h.jsx)(`div`, {
                  'data-slot': `combobox-content`,
                  className: o,
                  ...i,
                  children: n,
              })),
              (t[6] = n),
              (t[7] = i),
              (t[8] = o),
              (t[9] = s))
            : (s = t[9]),
        s
    );
}
function k(e) {
    let t = (0, m.c)(8),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = d(`grid gap-0.5`, n)), (t[3] = n), (t[4] = i));
    let a;
    return (
        t[5] !== r || t[6] !== i
            ? ((a = (0, h.jsx)(`div`, {
                  role: `listbox`,
                  'data-slot': `combobox-list`,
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
function A(e) {
    let t = (0, m.c)(28),
        n,
        r,
        i,
        o,
        s,
        c,
        l;
    t[0] === e
        ? ((n = t[1]),
          (r = t[2]),
          (i = t[3]),
          (o = t[4]),
          (s = t[5]),
          (c = t[6]),
          (l = t[7]))
        : (({
              value: i,
              label: o,
              disabled: l,
              className: r,
              children: n,
              onClick: s,
              ...c
          } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i),
          (t[4] = o),
          (t[5] = s),
          (t[6] = c),
          (t[7] = l));
    let u = l !== void 0 && l,
        { value: f, onSelectValue: p } = w(),
        g = f === i,
        _ = o ?? (typeof n == `string` ? n : i),
        v = g && `bg-primary/10 font-medium text-primary`,
        y;
    t[8] !== r || t[9] !== v
        ? ((y = d(
              `relative flex w-full cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-left text-sm outline-hidden select-none hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10 focus-visible:text-primary active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50`,
              v,
              r,
          )),
          (t[8] = r),
          (t[9] = v),
          (t[10] = y))
        : (y = t[10]);
    let b;
    t[11] !== _ || t[12] !== i || t[13] !== s || t[14] !== p
        ? ((b = (e) => {
              (p(i, _), s?.(e));
          }),
          (t[11] = _),
          (t[12] = i),
          (t[13] = s),
          (t[14] = p),
          (t[15] = b))
        : (b = t[15]);
    let x;
    t[16] === n
        ? (x = t[17])
        : ((x = (0, h.jsx)(`span`, { className: `truncate`, children: n })),
          (t[16] = n),
          (t[17] = x));
    let S;
    t[18] === g
        ? (S = t[19])
        : ((S =
              g &&
              (0, h.jsx)(`span`, {
                  className: `pointer-events-none absolute right-2 flex size-4 items-center justify-center text-primary`,
                  children: (0, h.jsx)(a, { className: `size-4` }),
              })),
          (t[18] = g),
          (t[19] = S));
    let C;
    return (
        t[20] !== u ||
        t[21] !== g ||
        t[22] !== c ||
        t[23] !== y ||
        t[24] !== b ||
        t[25] !== x ||
        t[26] !== S
            ? ((C = (0, h.jsxs)(`button`, {
                  type: `button`,
                  role: `option`,
                  'aria-selected': g,
                  disabled: u,
                  'data-slot': `combobox-item`,
                  className: y,
                  onClick: b,
                  ...c,
                  children: [x, S],
              })),
              (t[20] = u),
              (t[21] = g),
              (t[22] = c),
              (t[23] = y),
              (t[24] = b),
              (t[25] = x),
              (t[26] = S),
              (t[27] = C))
            : (C = t[27]),
        C
    );
}
function j(e) {
    let t = (0, m.c)(10),
        n,
        r,
        i;
    t[0] === e
        ? ((n = t[1]), (r = t[2]), (i = t[3]))
        : (({ className: n, children: i, ...r } = e),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r),
          (t[3] = i));
    let a = i === void 0 ? `No results found.` : i,
        o;
    t[4] === n
        ? (o = t[5])
        : ((o = d(`py-3 text-center text-sm text-muted-foreground`, n)),
          (t[4] = n),
          (t[5] = o));
    let s;
    return (
        t[6] !== a || t[7] !== r || t[8] !== o
            ? ((s = (0, h.jsx)(`div`, {
                  'data-slot': `combobox-empty`,
                  className: o,
                  ...r,
                  children: a,
              })),
              (t[6] = a),
              (t[7] = r),
              (t[8] = o),
              (t[9] = s))
            : (s = t[9]),
        s
    );
}
function M(e) {
    let t = (0, m.c)(49),
        {
            id: n,
            name: r,
            label: a,
            error: o,
            placeholder: s,
            emptyText: c,
            value: l,
            onValueChange: u,
            options: g,
            showClear: _,
            disabled: v,
            required: y,
            containerClassName: b,
            labelClassName: x,
            className: S,
        } = e,
        C = s === void 0 ? `Search...` : s,
        w = c === void 0 ? `No matching options found.` : c,
        D = l === void 0 ? `` : l,
        A = _ !== void 0 && _,
        M = v !== void 0 && v,
        P = y !== void 0 && y,
        F = (0, p.useId)(),
        I = n ?? r ?? F,
        [L, R] = (0, p.useState)(``),
        [z, B] = (0, p.useState)(!1),
        V;
    if (t[0] !== g || t[1] !== D) {
        let e;
        (t[3] === D
            ? (e = t[4])
            : ((e = (e) => e.value === D), (t[3] = D), (t[4] = e)),
            (V = g.find(e)),
            (t[0] = g),
            (t[1] = D),
            (t[2] = V));
    } else V = t[2];
    let ee = V,
        H;
    if (t[5] !== g || t[6] !== L) {
        bb0: {
            let e = L.trim().toLowerCase();
            if (!e) {
                H = g;
                break bb0;
            }
            H = g.filter((t) =>
                [t.label, t.value, t.description ?? ``, t.keywords ?? ``]
                    .join(` `)
                    .toLowerCase()
                    .includes(e),
            );
        }
        ((t[5] = g), (t[6] = L), (t[7] = H));
    } else H = t[7];
    let U = H,
        W;
    t[8] === b
        ? (W = t[9])
        : ((W = d(`grid gap-2`, b)), (t[8] = b), (t[9] = W));
    let G;
    t[10] !== I || t[11] !== a || t[12] !== x
        ? ((G =
              a != null &&
              (0, h.jsx)(f, { htmlFor: I, className: x, children: a })),
          (t[10] = I),
          (t[11] = a),
          (t[12] = x),
          (t[13] = G))
        : (G = t[13]);
    let te = ee?.label ?? D,
        K;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (e) => {
              (B(e), e || R(``));
          }),
          (t[14] = K))
        : (K = t[14]);
    let q;
    t[15] === u
        ? (q = t[16])
        : ((q = (e) => {
              (u?.(e), R(``));
          }),
          (t[15] = u),
          (t[16] = q));
    let ne = o ? !0 : void 0,
        J;
    t[17] === S
        ? (J = t[18])
        : ((J = d(
              `h-10 rounded-[10px] hover:border-primary/40 has-[[data-slot=input-group-control]:focus-visible]:border-primary has-[[data-slot=input-group-control]:focus-visible]:ring-primary/25`,
              S,
          )),
          (t[17] = S),
          (t[18] = J));
    let re, ie;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((re = () => R(``)),
          (ie = (e) => R(e.target.value)),
          (t[19] = re),
          (t[20] = ie))
        : ((re = t[19]), (ie = t[20]));
    let Y;
    t[21] !== I ||
    t[22] !== r ||
    t[23] !== C ||
    t[24] !== P ||
    t[25] !== A ||
    t[26] !== ne ||
    t[27] !== J
        ? ((Y = (0, h.jsx)(E, {
              id: I,
              name: r,
              placeholder: C,
              required: P,
              showClear: A,
              'aria-invalid': ne,
              className: J,
              onFocus: re,
              onChange: ie,
          })),
          (t[21] = I),
          (t[22] = r),
          (t[23] = C),
          (t[24] = P),
          (t[25] = A),
          (t[26] = ne),
          (t[27] = J),
          (t[28] = Y))
        : (Y = t[28]);
    let X;
    t[29] !== w || t[30] !== U
        ? ((X = U.length === 0 ? (0, h.jsx)(j, { children: w }) : U.map(N)),
          (t[29] = w),
          (t[30] = U),
          (t[31] = X))
        : (X = t[31]);
    let Z;
    t[32] === X
        ? (Z = t[33])
        : ((Z = (0, h.jsx)(O, { children: (0, h.jsx)(k, { children: X }) })),
          (t[32] = X),
          (t[33] = Z));
    let Q;
    t[34] !== M ||
    t[35] !== z ||
    t[36] !== te ||
    t[37] !== q ||
    t[38] !== Y ||
    t[39] !== Z ||
    t[40] !== D
        ? ((Q = (0, h.jsxs)(T, {
              value: D,
              displayValue: te,
              open: z,
              onOpenChange: K,
              onValueChange: q,
              disabled: M,
              children: [Y, Z],
          })),
          (t[34] = M),
          (t[35] = z),
          (t[36] = te),
          (t[37] = q),
          (t[38] = Y),
          (t[39] = Z),
          (t[40] = D),
          (t[41] = Q))
        : (Q = t[41]);
    let $;
    t[42] === o
        ? ($ = t[43])
        : (($ = (0, h.jsx)(i, { message: o })), (t[42] = o), (t[43] = $));
    let ae;
    return (
        t[44] !== G || t[45] !== Q || t[46] !== $ || t[47] !== W
            ? ((ae = (0, h.jsxs)(`div`, { className: W, children: [G, Q, $] })),
              (t[44] = G),
              (t[45] = Q),
              (t[46] = $),
              (t[47] = W),
              (t[48] = ae))
            : (ae = t[48]),
        ae
    );
}
function N(e) {
    return (0, h.jsx)(
        A,
        {
            value: e.value,
            label: e.label,
            disabled: e.disabled,
            children: (0, h.jsxs)(`span`, {
                className: `flex items-center justify-between gap-2`,
                children: [
                    (0, h.jsx)(`span`, {
                        className: `truncate`,
                        children: e.label,
                    }),
                    e.description &&
                        (0, h.jsx)(`span`, {
                            className: `shrink-0 text-xs text-muted-foreground`,
                            children: e.description,
                        }),
                ],
            }),
        },
        e.value,
    );
}
export { M as t };
