import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { t } from './dist-CkUBc4RO.js';
import { r as n } from './jsx-runtime-JNKNqq_b.js';
var r = e(n(), 1),
    i = Object.defineProperty,
    a = (e, t) => i(e, `name`, { value: t, configurable: !0 }),
    o = r.useInsertionEffect;
function s(e) {
    let n = r.useRef(e);
    return (
        typeof o == `function`
            ? o(() => {
                  n.current = e;
              })
            : t(() => {
                  n.current = e;
              }),
        r.useMemo(
            () =>
                (...e) =>
                    n.current?.(...e),
            [],
        )
    );
}
a(s, `useCallbackRef`);
export { s as t };
