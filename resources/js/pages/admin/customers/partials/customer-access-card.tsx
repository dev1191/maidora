import { router } from '@inertiajs/react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { status as updateStatus } from '@/routes/admin/customers';

export function CustomerAccessCard({
    customerId,
    status,
}: {
    customerId: number;
    status: string;
}) {
    const [reason, setReason] = useState('');
    const nextStatus = status === 'active' ? 'blocked' : 'active';

    return (
        <section className="case-card" aria-labelledby="access-title">
            <div className="case-card-head">
                <div className="case-card-heading">
                    <h2 className="case-card-title" id="access-title">
                        Account Access Control
                    </h2>
                </div>
            </div>
            <div className="space-y-4">
                <AppInput
                    id="status-reason"
                    label="Reason for status change"
                    placeholder="Enter reason..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                />
                <div className="case-actions">
                    <AppButton
                        type="button"
                        variant={
                            nextStatus === 'blocked' ? 'destructive' : 'default'
                        }
                        onClick={() =>
                            router.patch(
                                updateStatus.url(customerId),
                                { status: nextStatus, reason },
                                { preserveScroll: true },
                            )
                        }
                    >
                        {nextStatus === 'blocked'
                            ? 'Block Customer'
                            : 'Reactivate Customer'}
                    </AppButton>
                </div>
            </div>
        </section>
    );
}
