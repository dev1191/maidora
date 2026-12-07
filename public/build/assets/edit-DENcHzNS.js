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
    let t = (0, f.c)(79),
        {
            worker: m,
            zones: h,
            services: g,
            compensationPlans: _,
            documentTypes: v,
        } = e,
        y = _[0]?.id ? String(_[0].id) : ``,
        b;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = []), (t[0] = b))
        : (b = t[0]);
    let x;
    t[1] !== y ||
    t[2] !== m.approval_status ||
    t[3] !== m.availability_status ||
    t[4] !== m.display_name ||
    t[5] !== m.email ||
    t[6] !== m.home_zone_id ||
    t[7] !== m.phone ||
    t[8] !== m.service_ids
        ? ((x = {
              _method: `patch`,
              display_name: m.display_name,
              phone: m.phone,
              email: m.email,
              password: ``,
              avatar: null,
              home_zone_id: m.home_zone_id,
              approval_status: m.approval_status,
              availability_status: m.availability_status,
              compensation_plan_id: y,
              service_ids: m.service_ids,
              documents: b,
          }),
          (t[1] = y),
          (t[2] = m.approval_status),
          (t[3] = m.availability_status),
          (t[4] = m.display_name),
          (t[5] = m.email),
          (t[6] = m.home_zone_id),
          (t[7] = m.phone),
          (t[8] = m.service_ids),
          (t[9] = x))
        : (x = t[9]);
    let S = r(x),
        C;
    t[10] === S
        ? (C = t[11])
        : ((C = function (e) {
              let t = S.data.service_ids;
              S.setData(
                  `service_ids`,
                  t.includes(e) ? t.filter((t) => t !== e) : [...t, e],
              );
          }),
          (t[10] = S),
          (t[11] = C));
    let w = C,
        T;
    t[12] !== v[0] || t[13] !== S
        ? ((T = function () {
              S.setData(`documents`, [
                  ...S.data.documents,
                  {
                      document_type_id: v[0]?.id ? String(v[0].id) : ``,
                      document_file: null,
                  },
              ]);
          }),
          (t[12] = v[0]),
          (t[13] = S),
          (t[14] = T))
        : (T = t[14]);
    let E = T,
        D;
    t[15] === S
        ? (D = t[16])
        : ((D = function (e) {
              S.setData(
                  `documents`,
                  S.data.documents.filter((t, n) => n !== e),
              );
          }),
          (t[15] = S),
          (t[16] = D));
    let O = D,
        k;
    t[17] === S
        ? (k = t[18])
        : ((k = function (e, t) {
              S.setData(
                  `documents`,
                  S.data.documents.map((n, r) =>
                      r === e ? { ...n, ...t } : n,
                  ),
              );
          }),
          (t[17] = S),
          (t[18] = k));
    let A = k,
        j;
    t[19] !== S || t[20] !== m.id
        ? ((j = function (e) {
              (e.preventDefault(), S.post(`/admin/workers/${m.id}`));
          }),
          (t[19] = S),
          (t[20] = m.id),
          (t[21] = j))
        : (j = t[21]);
    let M = j,
        N;
    t[22] !== S.data.home_zone_id || t[23] !== h
        ? ((N =
              h.find((e) => String(e.id) === S.data.home_zone_id)?.name ??
              `Unassigned`),
          (t[22] = S.data.home_zone_id),
          (t[23] = h),
          (t[24] = N))
        : (N = t[24]);
    let P = N,
        F;
    t[25] !== _ || t[26] !== S.data.compensation_plan_id
        ? ((F =
              _.find((e) => String(e.id) === S.data.compensation_plan_id)
                  ?.name ?? `Default`),
          (t[25] = _),
          (t[26] = S.data.compensation_plan_id),
          (t[27] = F))
        : (F = t[27]);
    let I = F,
        L = `Edit Worker: ${m.display_name}`,
        R;
    t[28] === L
        ? (R = t[29])
        : ((R = (0, p.jsx)(n, { title: L })), (t[28] = L), (t[29] = R));
    let z;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = o()), (t[30] = z))
        : (z = t[30]);
    let B;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, p.jsx)(`header`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b pb-6`,
              children: (0, p.jsxs)(`div`, {
                  className: `space-y-1`,
                  children: [
                      (0, p.jsxs)(i, {
                          href: z.url,
                          className: `inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground`,
                          children: [
                              (0, p.jsx)(a, { className: `size-4` }),
                              (0, p.jsx)(`span`, { children: `Workers` }),
                          ],
                      }),
                      (0, p.jsx)(`h1`, {
                          className: `text-2xl font-semibold tracking-tight md:text-3xl`,
                          children: `Edit worker`,
                      }),
                      (0, p.jsx)(`p`, {
                          className: `text-sm text-muted-foreground`,
                          children: `Update account details, operational zone, eligible services, and verification documents.`,
                      }),
                  ],
              }),
          })),
          (t[31] = B))
        : (B = t[31]);
    let V, H;
    t[32] === S
        ? ((V = t[33]), (H = t[34]))
        : ((V = (e, t) => S.setData(e, t)),
          (H = (e) => S.setData(`avatar`, e)),
          (t[32] = S),
          (t[33] = V),
          (t[34] = H));
    let U;
    t[35] !== S.data || t[36] !== S.errors || t[37] !== V || t[38] !== H
        ? ((U = (0, p.jsx)(c, {
              data: S.data,
              errors: S.errors,
              onChange: V,
              onAvatarChange: H,
          })),
          (t[35] = S.data),
          (t[36] = S.errors),
          (t[37] = V),
          (t[38] = H),
          (t[39] = U))
        : (U = t[39]);
    let W;
    t[40] === S
        ? (W = t[41])
        : ((W = (e, t) => S.setData(e, t)), (t[40] = S), (t[41] = W));
    let G;
    t[42] !== _ ||
    t[43] !== S.data ||
    t[44] !== S.errors ||
    t[45] !== W ||
    t[46] !== h
        ? ((G = (0, p.jsx)(l, {
              data: S.data,
              errors: S.errors,
              zones: h,
              compensationPlans: _,
              onChange: W,
          })),
          (t[42] = _),
          (t[43] = S.data),
          (t[44] = S.errors),
          (t[45] = W),
          (t[46] = h),
          (t[47] = G))
        : (G = t[47]);
    let K;
    t[48] !== S.data.service_ids || t[49] !== g || t[50] !== w
        ? ((K = (0, p.jsx)(u, {
              services: g,
              selectedIds: S.data.service_ids,
              onToggle: w,
          })),
          (t[48] = S.data.service_ids),
          (t[49] = g),
          (t[50] = w),
          (t[51] = K))
        : (K = t[51]);
    let q;
    t[52] !== E ||
    t[53] !== v ||
    t[54] !== S.data.documents ||
    t[55] !== O ||
    t[56] !== A
        ? ((q = (0, p.jsx)(s, {
              documents: S.data.documents,
              documentTypes: v,
              onAdd: E,
              onRemove: O,
              onUpdate: A,
          })),
          (t[52] = E),
          (t[53] = v),
          (t[54] = S.data.documents),
          (t[55] = O),
          (t[56] = A),
          (t[57] = q))
        : (q = t[57]);
    let J;
    t[58] !== U || t[59] !== G || t[60] !== K || t[61] !== q
        ? ((J = (0, p.jsxs)(`div`, {
              className: `space-y-8`,
              children: [U, G, K, q],
          })),
          (t[58] = U),
          (t[59] = G),
          (t[60] = K),
          (t[61] = q),
          (t[62] = J))
        : (J = t[62]);
    let Y;
    t[63] !== S.data.approval_status ||
    t[64] !== S.data.display_name ||
    t[65] !== S.data.documents.length ||
    t[66] !== S.data.phone ||
    t[67] !== S.data.service_ids.length ||
    t[68] !== S.processing ||
    t[69] !== I ||
    t[70] !== P
        ? ((Y = (0, p.jsx)(d, {
              displayName: S.data.display_name,
              phone: S.data.phone,
              zoneName: P,
              planName: I,
              approvalStatus: S.data.approval_status,
              servicesCount: S.data.service_ids.length,
              documentsCount: S.data.documents.length,
              processing: S.processing,
          })),
          (t[63] = S.data.approval_status),
          (t[64] = S.data.display_name),
          (t[65] = S.data.documents.length),
          (t[66] = S.data.phone),
          (t[67] = S.data.service_ids.length),
          (t[68] = S.processing),
          (t[69] = I),
          (t[70] = P),
          (t[71] = Y))
        : (Y = t[71]);
    let X;
    t[72] !== M || t[73] !== J || t[74] !== Y
        ? ((X = (0, p.jsxs)(`div`, {
              className: `mx-auto flex w-full max-w-8xl flex-1 flex-col gap-8 p-4 md:p-8`,
              children: [
                  B,
                  (0, p.jsxs)(`form`, {
                      onSubmit: M,
                      className: `grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start`,
                      children: [J, Y],
                  }),
              ],
          })),
          (t[72] = M),
          (t[73] = J),
          (t[74] = Y),
          (t[75] = X))
        : (X = t[75]);
    let Z;
    return (
        t[76] !== R || t[77] !== X
            ? ((Z = (0, p.jsxs)(p.Fragment, { children: [R, X] })),
              (t[76] = R),
              (t[77] = X),
              (t[78] = Z))
            : (Z = t[78]),
        Z
    );
}
export { m as default };
