import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './file-text-C_aBfQBA.js';
import { t as r } from './plus-Dy-yH_lE.js';
import { t as i } from './trash-2-Dbo1Vy7k.js';
import { t as a } from './app-button-DAWzg1RC.js';
import { t as o } from './app-select-DOtIdnTK.js';
import { t as s } from './app-uploader-Ypg0b1cb.js';
var c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(12),
        {
            documents: u,
            documentTypes: f,
            onAdd: p,
            onRemove: m,
            onUpdate: h,
        } = e,
        g;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, l.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, l.jsx)(`h2`, {
                      className: `text-base font-semibold`,
                      children: `Verification documents`,
                  }),
                  (0, l.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Attach Aadhaar, PAN, or background check files (JPG, PNG, or PDF).`,
                  }),
              ],
          })),
          (t[0] = g))
        : (g = t[0]);
    let _;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, l.jsx)(r, { className: `size-4` })), (t[1] = _))
        : (_ = t[1]);
    let v;
    t[2] === p
        ? (v = t[3])
        : ((v = (0, l.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: [
                  g,
                  (0, l.jsx)(a, {
                      type: `button`,
                      variant: `outline`,
                      size: `sm`,
                      icon: _,
                      onClick: p,
                      children: `Add document`,
                  }),
              ],
          })),
          (t[2] = p),
          (t[3] = v));
    let y;
    t[4] !== f || t[5] !== u || t[6] !== m || t[7] !== h
        ? ((y =
              u.length === 0
                  ? (0, l.jsxs)(`div`, {
                        className: `flex flex-col items-center justify-center rounded-lg border border-dashed py-8 text-center`,
                        children: [
                            (0, l.jsx)(n, {
                                className: `mb-2 size-6 text-muted-foreground`,
                            }),
                            (0, l.jsx)(`p`, {
                                className: `text-sm font-medium`,
                                children: `No documents attached yet`,
                            }),
                            (0, l.jsx)(`p`, {
                                className: `text-xs text-muted-foreground`,
                                children: `Click “Add document” to upload one or more IDs.`,
                            }),
                        ],
                    })
                  : (0, l.jsx)(`div`, {
                        className: `space-y-3`,
                        children: u.map((e, t) =>
                            (0, l.jsxs)(
                                `div`,
                                {
                                    className: `grid items-end gap-3 rounded-lg border bg-background p-3 md:grid-cols-[1fr_1fr_auto]`,
                                    children: [
                                        (0, l.jsx)(o, {
                                            label: `Document type`,
                                            placeholder: `Select type`,
                                            value: e.document_type_id || void 0,
                                            onValueChange: (e) =>
                                                h(t, { document_type_id: e }),
                                            options: f.map(d),
                                        }),
                                        (0, l.jsx)(s, {
                                            label: `File`,
                                            value: e.document_file,
                                            accept: `.jpg,.jpeg,.png,.pdf`,
                                            maxSizeMB: 5,
                                            onChange: (e) =>
                                                h(t, { document_file: e }),
                                            required: !0,
                                        }),
                                        (0, l.jsx)(a, {
                                            type: `button`,
                                            variant: `ghost`,
                                            size: `icon`,
                                            'aria-label': `Remove document`,
                                            onClick: () => m(t),
                                            children: (0, l.jsx)(i, {
                                                className: `size-4 text-muted-foreground`,
                                            }),
                                        }),
                                    ],
                                },
                                t,
                            ),
                        ),
                    })),
          (t[4] = f),
          (t[5] = u),
          (t[6] = m),
          (t[7] = h),
          (t[8] = y))
        : (y = t[8]);
    let b;
    return (
        t[9] !== v || t[10] !== y
            ? ((b = (0, l.jsxs)(`section`, {
                  className: `space-y-4 rounded-xl border bg-card p-6`,
                  children: [v, y],
              })),
              (t[9] = v),
              (t[10] = y),
              (t[11] = b))
            : (b = t[11]),
        b
    );
}
function d(e) {
    return { label: e.name, value: String(e.id) };
}
export { u as WorkerDocumentsSection };
