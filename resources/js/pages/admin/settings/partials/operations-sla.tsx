import { useForm } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { update } from '@/routes/admin/settings/sla';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export type OperationsSlaSettingsData = {
    dispatch_searching_alert_minutes: number;
    ticket_high_priority_response_minutes: number;
    ticket_normal_response_minutes: number;
    worker_verification_review_hours: number;
    safety_issue_acknowledge_minutes: number;
    finance_exception_review_hours: number;
};

export function OperationsSlaTab({
    initial,
}: {
    initial: OperationsSlaSettingsData;
}) {
    const form = useForm(initial);

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.put(update().url, { preserveScroll: true });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Operations SLA Thresholds</CardTitle>
                <CardDescription>
                    Configure alert thresholds for dispatch, support tickets,
                    verification, and finance exceptions.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                    <AppInput
                        label="Dispatch searching alert (minutes)"
                        type="number"
                        min={1}
                        value={form.data.dispatch_searching_alert_minutes}
                        onChange={(e) =>
                            form.setData(
                                'dispatch_searching_alert_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.dispatch_searching_alert_minutes}
                    />
                    <AppInput
                        label="High-priority ticket response (minutes)"
                        type="number"
                        min={1}
                        value={form.data.ticket_high_priority_response_minutes}
                        onChange={(e) =>
                            form.setData(
                                'ticket_high_priority_response_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={
                            form.errors.ticket_high_priority_response_minutes
                        }
                    />
                    <AppInput
                        label="Normal ticket response (minutes)"
                        type="number"
                        min={1}
                        value={form.data.ticket_normal_response_minutes}
                        onChange={(e) =>
                            form.setData(
                                'ticket_normal_response_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.ticket_normal_response_minutes}
                    />
                    <AppInput
                        label="Worker verification review (hours)"
                        type="number"
                        min={1}
                        value={form.data.worker_verification_review_hours}
                        onChange={(e) =>
                            form.setData(
                                'worker_verification_review_hours',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.worker_verification_review_hours}
                    />
                    <AppInput
                        label="Safety issue acknowledge (minutes)"
                        type="number"
                        min={1}
                        value={form.data.safety_issue_acknowledge_minutes}
                        onChange={(e) =>
                            form.setData(
                                'safety_issue_acknowledge_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.safety_issue_acknowledge_minutes}
                    />
                    <AppInput
                        label="Finance exception review (hours)"
                        type="number"
                        min={1}
                        value={form.data.finance_exception_review_hours}
                        onChange={(e) =>
                            form.setData(
                                'finance_exception_review_hours',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.finance_exception_review_hours}
                    />
                    <div className="md:col-span-2">
                        <AppButton type="submit" loading={form.processing}>
                            Save SLA Settings
                        </AppButton>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
