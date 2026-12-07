import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { o as t } from './dist-BbC2gxNI.js';
import { r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-drawer-CddNoVCO.js';
import { t as o } from './app-input-ZmafDdP4.js';
import { t as s } from './app-phone-input-D6CJwixv.js';
import { t as c } from './app-select-DOtIdnTK.js';
import { t as l } from './button-CA1PmE-k.js';
import { Xt as u } from './app-vZQhOQgb.js';
var d = e(n(), 1),
    f = r();
function p({ customer: e, onClose: n }) {
    let r = t({ display_name: ``, phone: ``, email: ``, status: `active` });
    (0, d.useEffect)(() => {
        e &&
            (r.setData({
                display_name: e.display_name,
                phone: e.phone ?? ``,
                email: e.email ?? ``,
                status: e.status,
            }),
            r.clearErrors());
    }, [e]);
    function p(t) {
        (t.preventDefault(),
            e && r.put(u.url(e.id), { preserveScroll: !0, onSuccess: n }));
    }
    return (0, f.jsx)(a, {
        open: e !== null,
        onOpenChange: (e) => {
            e || n();
        },
        title: `Edit Customer`,
        description: `Update customer contact details and account status.`,
        footer: (0, f.jsxs)(`div`, {
            className: `flex justify-end gap-2`,
            children: [
                (0, f.jsx)(l, {
                    type: `button`,
                    variant: `outline`,
                    onClick: n,
                    children: `Cancel`,
                }),
                (0, f.jsx)(i, {
                    type: `submit`,
                    form: `edit-customer-form`,
                    disabled: r.processing,
                    children: `Save Changes`,
                }),
            ],
        }),
        children: (0, f.jsxs)(`form`, {
            id: `edit-customer-form`,
            onSubmit: p,
            className: `grid gap-4`,
            children: [
                (0, f.jsx)(o, {
                    label: `Display Name`,
                    value: r.data.display_name,
                    onChange: (e) => r.setData(`display_name`, e.target.value),
                    error: r.errors.display_name,
                    required: !0,
                }),
                (0, f.jsx)(s, {
                    id: `customer_phone`,
                    label: `Phone`,
                    value: r.data.phone,
                    onChange: (e) => r.setData(`phone`, e),
                    error: r.errors.phone,
                    required: !0,
                }),
                (0, f.jsx)(o, {
                    label: `Email`,
                    type: `email`,
                    value: r.data.email,
                    onChange: (e) => r.setData(`email`, e.target.value),
                    error: r.errors.email,
                }),
                (0, f.jsx)(c, {
                    label: `Status`,
                    value: r.data.status,
                    onValueChange: (e) => r.setData(`status`, e),
                    error: r.errors.status,
                    options: [
                        { label: `Active`, value: `active` },
                        { label: `Blocked`, value: `blocked` },
                    ],
                }),
            ],
        }),
    });
}
export { p as EditCustomerDrawer };
