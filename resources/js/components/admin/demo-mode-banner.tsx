import { usePage } from "@inertiajs/react";
import { ShieldAlert } from "lucide-react";

export function DemoModeBanner() {
    const { isDemo } = usePage<{ isDemo?: boolean }>().props;

    if (!isDemo) {
        return null;
    }

    return (
        <div className="flex items-center gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
            <ShieldAlert className="size-3.5 shrink-0" />
            <span>
                Demo Mode: Admin submissions are disabled and sensitive data
            </span>
        </div>
    );
}
