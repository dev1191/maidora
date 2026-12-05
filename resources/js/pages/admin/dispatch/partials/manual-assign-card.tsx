import { useForm } from '@inertiajs/react';
import { type SyntheticEvent } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { assign } from '@/routes/admin/dispatch';
import type { DispatchBooking, OnlineWorker } from './types';

type Props = {
    booking: DispatchBooking;
    onlineWorkers: OnlineWorker[];
    onClose: () => void;
};

export function ManualAssignCard({ booking, onlineWorkers, onClose }: Props) {
    const form = useForm({
        worker_id: '',
        override_reason: '',
    });

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        form.post(assign.url(booking.id), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onClose();
            },
        });
    }

    return (
        <AppDrawer
            open
            onOpenChange={(isOpen) => {
                if (!isOpen) {
                    onClose();
                }
            }}
            title={`Manual Assign — #${booking.booking_number}`}
            description="Select an available worker and optionally provide an override reason."
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <AppSelect
                    label="Worker"
                    value={form.data.worker_id}
                    onValueChange={(value) => form.setData('worker_id', value)}
                    options={[
                        { value: '', label: 'Select worker...' },
                        ...onlineWorkers.map((w) => ({
                            value: String(w.id),
                            label: `${w.display_name} (${w.worker_code}) — ${w.availability_status}`,
                        })),
                    ]}
                    error={form.errors.worker_id}
                />

                <AppInput
                    id="override_reason"
                    label="Override Reason (optional)"
                    value={form.data.override_reason}
                    onChange={(e) =>
                        form.setData('override_reason', e.target.value)
                    }
                    placeholder="Manual ops override"
                    error={form.errors.override_reason}
                />

                <div className="flex items-center gap-2 pt-2">
                    <AppButton
                        type="submit"
                        size="sm"
                        disabled={form.processing}
                    >
                        Confirm Assignment
                    </AppButton>
                    <AppButton
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={onClose}
                    >
                        Cancel
                    </AppButton>
                </div>
            </form>
        </AppDrawer>
    );
}
