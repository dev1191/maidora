import { AppDrawer } from '@/components/app-drawer';

export type EarningStatementRow = {
    id: number;
    worker_name: string;
    worker_code: string | null;
    earning_date: string;
    currency: string;
    gross_minor: number;
    reversal_minor: number;
    net_minor: number;
    available_minor: number;
    reserved_minor: number;
    paid_minor: number;
    entries_count: number;
};

type Props = {
    statement: EarningStatementRow | null;
    onClose: () => void;
    formatMinor: (minor: number, currency: string) => string;
};

export function StatementDetailDrawer({
    statement,
    onClose,
    formatMinor,
}: Props) {
    if (!statement) {
        return null;
    }

    return (
        <AppDrawer
            open
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
            title={`${statement.worker_name} — ${statement.earning_date}`}
            description="Daily statement breakdown"
        >
            <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Gross</dt>
                    <dd className="font-medium">
                        {formatMinor(statement.gross_minor, statement.currency)}
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Reversals</dt>
                    <dd className="font-medium">
                        {formatMinor(
                            statement.reversal_minor,
                            statement.currency,
                        )}
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Net</dt>
                    <dd className="font-semibold">
                        {formatMinor(statement.net_minor, statement.currency)}
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Available</dt>
                    <dd>
                        {formatMinor(
                            statement.available_minor,
                            statement.currency,
                        )}
                    </dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-muted-foreground">Paid</dt>
                    <dd>
                        {formatMinor(statement.paid_minor, statement.currency)}
                    </dd>
                </div>
            </dl>
        </AppDrawer>
    );
}
