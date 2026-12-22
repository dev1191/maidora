import { Badge } from '@/components/ui/badge';

const styleMap: Record<string, string> = {
    active: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    approved: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    completed: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    paid: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    online: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    searching: 'border-sky-200 bg-sky-50 text-sky-800',
    assigned: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    accepted: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    arriving: 'border-violet-200 bg-violet-50 text-violet-800',
    arrived: 'border-violet-200 bg-violet-50 text-violet-800',
    in_progress: 'border-blue-200 bg-blue-50 text-blue-800',
    pending: 'border-amber-200 bg-amber-50 text-amber-800',
    pending_payment: 'border-amber-200 bg-amber-50 text-amber-800',
    paused: 'border-amber-200 bg-amber-50 text-amber-800',
    rejected: 'border-red-200 bg-red-50 text-red-800',
    blocked: 'border-red-200 bg-red-50 text-red-800',
    suspended: 'border-red-200 bg-red-50 text-red-800',
    cancelled: 'border-red-200 bg-red-50 text-red-800',
    failed: 'border-red-200 bg-red-50 text-red-800',
    disputed: 'border-orange-200 bg-orange-50 text-orange-800',
    expired: 'border-slate-200 bg-slate-100 text-slate-700',
    exhausted: 'border-slate-200 bg-slate-100 text-slate-700',
    offline: 'border-slate-200 bg-slate-100 text-slate-700',
};

export function StatusBadge({ status }: { status: string }) {
    const classes =
        styleMap[status] ?? 'border-slate-200 bg-slate-100 text-slate-800';

    return (
        <Badge variant="outline" className={`capitalize ${classes}`}>
            {status.replace(/_/g, ' ')}
        </Badge>
    );
}
