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
    grace_time_minutes?: number;
    on_time_bonus_minor?: number;
    late_penalty_minor?: number;
    absent_penalty_minor?: number;
    late_cancel_fee_minor?: number;
    door_wait_minutes?: number;
    max_earnings_date_range_days?: number;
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
                    <AppInput
                        label="Grace time (minutes)"
                        type="number"
                        min={0}
                        value={form.data.grace_time_minutes ?? 10}
                        onChange={(e) =>
                            form.setData(
                                'grace_time_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.grace_time_minutes}
                    />
                    <AppInput
                        label="Door wait time (minutes)"
                        type="number"
                        min={0}
                        value={form.data.door_wait_minutes ?? 10}
                        onChange={(e) =>
                            form.setData(
                                'door_wait_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.door_wait_minutes}
                    />
                    <AppInput
                        label="On-time bonus (minor units)"
                        type="number"
                        min={0}
                        value={form.data.on_time_bonus_minor ?? 5000}
                        onChange={(e) =>
                            form.setData(
                                'on_time_bonus_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.on_time_bonus_minor}
                    />
                    <AppInput
                        label="Late penalty (minor units)"
                        type="number"
                        min={0}
                        value={form.data.late_penalty_minor ?? 5000}
                        onChange={(e) =>
                            form.setData(
                                'late_penalty_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.late_penalty_minor}
                    />
                    <AppInput
                        label="Absent penalty (minor units)"
                        type="number"
                        min={0}
                        value={form.data.absent_penalty_minor ?? 20000}
                        onChange={(e) =>
                            form.setData(
                                'absent_penalty_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.absent_penalty_minor}
                    />
                    <AppInput
                        label="Late-cancel fee (minor units)"
                        type="number"
                        min={0}
                        value={form.data.late_cancel_fee_minor ?? 5000}
                        onChange={(e) =>
                            form.setData(
                                'late_cancel_fee_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.late_cancel_fee_minor}
                    />
                    <AppInput
                        label="Max earnings date range (days)"
                        type="number"
                        min={1}
                        value={form.data.max_earnings_date_range_days ?? 90}
                        onChange={(e) =>
                            form.setData(
                                'max_earnings_date_range_days',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.max_earnings_date_range_days}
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
