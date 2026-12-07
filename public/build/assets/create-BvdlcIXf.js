import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, o as r, r as i } from './dist-BbC2gxNI.js';
import { Zn as a, on as o } from './app-vZQhOQgb.js';
import { WorkerDocumentsSection as s } from './worker-documents-section-rPcRrWCX.js';
import { WorkerIdentitySection as c } from './worker-identity-section-DLjbBkIr.js';
import { WorkerOperationsSection as l } from './worker-operations-section-MWmTT4Ll.js';
import { WorkerServicesSection as u } from './worker-services-section-CFxdVyTd.js';
import { WorkerSummarySidebar as d } from './worker-summary-sidebar-Co_MakbZ.js';
var f = e(),
    p = t();
function m(e) {
    let t = (0, f.c)(66),
        { zones: m, services: h, compensationPlans: g, documentTypes: _ } = e,
        v = g[0]?.id ? String(g[0].id) : ``,
        y;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = []), (t[0] = y))
        : (y = t[0]);
    let b;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = []), (t[1] = b))
        : (b = t[1]);
    let x;
    t[2] === v
        ? (x = t[3])
        : ((x = {
              display_name: ``,
              phone: ``,
              email: ``,
              password: ``,
              home_zone_id: ``,
              approval_status: `approved`,
              availability_status: `offline`,
              compensation_plan_id: v,
              service_ids: y,
              documents: b,
          }),
          (t[2] = v),
          (t[3] = x));
    let S = r(x),
        C;
    t[4] === S
        ? (C = t[5])
        : ((C = function (e) {
              let t = S.data.service_ids;
              S.setData(
                  `service_ids`,
                  t.includes(e) ? t.filter((t) => t !== e) : [...t, e],
              );
          }),
          (t[4] = S),
          (t[5] = C));
    let w = C,
        T;
    t[6] !== _[0] || t[7] !== S
        ? ((T = function () {
              S.setData(`documents`, [
                  ...S.data.documents,
                  {
                      document_type_id: _[0]?.id ? String(_[0].id) : ``,
                      document_file: null,
                  },
              ]);
          }),
          (t[6] = _[0]),
          (t[7] = S),
          (t[8] = T))
        : (T = t[8]);
    let E = T,
        D;
    t[9] === S
        ? (D = t[10])
        : ((D = function (e) {
              S.setData(
                  `documents`,
                  S.data.documents.filter((t, n) => n !== e),
              );
          }),
          (t[9] = S),
          (t[10] = D));
    let O = D,
        k;
    t[11] === S
        ? (k = t[12])
        : ((k = function (e, t) {
              S.setData(
                  `documents`,
                  S.data.documents.map((n, r) =>
                      r === e ? { ...n, ...t } : n,
                  ),
              );
          }),
          (t[11] = S),
          (t[12] = k));
    let A = k,
        j;
    t[13] === S
        ? (j = t[14])
        : ((j = function (e) {
              (e.preventDefault(), S.post(`/admin/workers`));
          }),
          (t[13] = S),
          (t[14] = j));
    let M = j,
        N;
    t[15] !== S.data.home_zone_id || t[16] !== m
        ? ((N =
              m.find((e) => String(e.id) === S.data.home_zone_id)?.name ??
              `Unassigned`),
          (t[15] = S.data.home_zone_id),
          (t[16] = m),
          (t[17] = N))
        : (N = t[17]);
    let P = N,
        F;
    t[18] !== g || t[19] !== S.data.compensation_plan_id
        ? ((F =
              g.find((e) => String(e.id) === S.data.compensation_plan_id)
                  ?.name ?? `Default`),
          (t[18] = g),
          (t[19] = S.data.compensation_plan_id),
          (t[20] = F))
        : (F = t[20]);
    let I = F,
        L;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, p.jsx)(n, { title: `Create Worker` })), (t[21] = L))
        : (L = t[21]);
    let R;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = o()), (t[22] = R))
        : (R = t[22]);
    let z;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, p.jsx)(`header`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b pb-6`,
              children: (0, p.jsxs)(`div`, {
                  className: `space-y-1`,
                  children: [
                      (0, p.jsxs)(i, {
                          href: R.url,
                          className: `inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground`,
                          children: [
                              (0, p.jsx)(a, { className: `size-4` }),
                              (0, p.jsx)(`span`, { children: `Workers` }),
                          ],
                      }),
                      (0, p.jsx)(`h1`, {
                          className: `text-2xl font-semibold tracking-tight md:text-3xl`,
                          children: `Onboard a new worker`,
                      }),
                      (0, p.jsx)(`p`, {
                          className: `text-sm text-muted-foreground`,
                          children: `Set up account credentials, operational zone, compensation tier, eligible services, and verification documents.`,
                      }),
                  ],
              }),
          })),
          (t[23] = z))
        : (z = t[23]);
    let B;
    t[24] === S
        ? (B = t[25])
        : ((B = (e, t) => S.setData(e, t)), (t[24] = S), (t[25] = B));
    let V;
    t[26] !== S.data || t[27] !== S.errors || t[28] !== B
        ? ((V = (0, p.jsx)(c, { data: S.data, errors: S.errors, onChange: B })),
          (t[26] = S.data),
          (t[27] = S.errors),
          (t[28] = B),
          (t[29] = V))
        : (V = t[29]);
    let H;
    t[30] === S
        ? (H = t[31])
        : ((H = (e, t) => S.setData(e, t)), (t[30] = S), (t[31] = H));
    let U;
    t[32] !== g ||
    t[33] !== S.data ||
    t[34] !== S.errors ||
    t[35] !== H ||
    t[36] !== m
        ? ((U = (0, p.jsx)(l, {
              data: S.data,
              errors: S.errors,
              zones: m,
              compensationPlans: g,
              onChange: H,
          })),
          (t[32] = g),
          (t[33] = S.data),
          (t[34] = S.errors),
          (t[35] = H),
          (t[36] = m),
          (t[37] = U))
        : (U = t[37]);
    let W;
    t[38] !== S.data.service_ids || t[39] !== h || t[40] !== w
        ? ((W = (0, p.jsx)(u, {
              services: h,
              selectedIds: S.data.service_ids,
              onToggle: w,
          })),
          (t[38] = S.data.service_ids),
          (t[39] = h),
          (t[40] = w),
          (t[41] = W))
        : (W = t[41]);
    let G;
    t[42] !== E ||
    t[43] !== _ ||
    t[44] !== S.data.documents ||
    t[45] !== O ||
    t[46] !== A
        ? ((G = (0, p.jsx)(s, {
              documents: S.data.documents,
              documentTypes: _,
              onAdd: E,
              onRemove: O,
              onUpdate: A,
          })),
          (t[42] = E),
          (t[43] = _),
          (t[44] = S.data.documents),
          (t[45] = O),
          (t[46] = A),
          (t[47] = G))
        : (G = t[47]);
    let K;
    t[48] !== V || t[49] !== U || t[50] !== W || t[51] !== G
        ? ((K = (0, p.jsxs)(`div`, {
              className: `space-y-8`,
              children: [V, U, W, G],
          })),
          (t[48] = V),
          (t[49] = U),
          (t[50] = W),
          (t[51] = G),
          (t[52] = K))
        : (K = t[52]);
    let q;
    t[53] !== S.data.approval_status ||
    t[54] !== S.data.display_name ||
    t[55] !== S.data.documents.length ||
    t[56] !== S.data.phone ||
    t[57] !== S.data.service_ids.length ||
    t[58] !== S.processing ||
    t[59] !== I ||
    t[60] !== P
        ? ((q = (0, p.jsx)(d, {
              displayName: S.data.display_name,
              phone: S.data.phone,
              zoneName: P,
              planName: I,
              approvalStatus: S.data.approval_status,
              servicesCount: S.data.service_ids.length,
              documentsCount: S.data.documents.length,
              processing: S.processing,
          })),
          (t[53] = S.data.approval_status),
          (t[54] = S.data.display_name),
          (t[55] = S.data.documents.length),
          (t[56] = S.data.phone),
          (t[57] = S.data.service_ids.length),
          (t[58] = S.processing),
          (t[59] = I),
          (t[60] = P),
          (t[61] = q))
        : (q = t[61]);
    let J;
    return (
        t[62] !== M || t[63] !== K || t[64] !== q
            ? ((J = (0, p.jsxs)(p.Fragment, {
                  children: [
                      L,
                      (0, p.jsxs)(`div`, {
                          className: `mx-auto flex w-full max-w-8xl flex-1 flex-col gap-8 p-4 md:p-8`,
                          children: [
                              z,
                              (0, p.jsxs)(`form`, {
                                  onSubmit: M,
                                  className: `grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start`,
                                  children: [K, q],
                              }),
                          ],
                      }),
                  ],
              })),
              (t[62] = M),
              (t[63] = K),
              (t[64] = q),
              (t[65] = J))
            : (J = t[65]),
        J
    );
}
export { m as default };
