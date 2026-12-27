import { useForm } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppSelect } from '@/components/app-select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { store } from '@/routes/admin/shifts';

export function ScheduleShiftForm({
    workers,
    zones,
}: {
    workers: { id: number; display_name: string; worker_code: string }[];
    zones: { id: number; name: string }[];
}) {
    const today = new Date().toISOString().slice(0, 10);
    const form = useForm({
        worker_profile_id: workers[0]?.id ? String(workers[0].id) : '',
        zone_id: zones[0]?.id ? String(zones[0].id) : '',
        shift_date: today,
        scheduled_start_at: `${today}T09:00`,
        scheduled_end_at: `${today}T17:00`,
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle>Schedule Worker Shift</CardTitle>
                <CardDescription>
                    Assign a worker to a scheduled shift window.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.post(store.url(), {
                            preserveScroll: true,
                        });
                    }}
                    className="grid gap-4 sm:grid-cols-5"
                >
                    <AppSelect
                        label="Worker"
                        value={form.data.worker_profile_id}
                        onValueChange={(value) =>
                            form.setData('worker_profile_id', value)
                        }
                        placeholder="Select worker"
                        error={form.errors.worker_profile_id}
                        options={workers.map((w) => ({
                            value: String(w.id),
                            label: w.display_name,
                        }))}
                    />
                    <AppSelect
                        label="Zone"
                        value={form.data.zone_id || 'none'}
                        onValueChange={(value) =>
                            form.setData(
                                'zone_id',
                                value === 'none' ? '' : value,
                            )
                        }
                        placeholder="No zone"
                        error={form.errors.zone_id}
                        options={[
                            { value: 'none', label: 'No zone' },
                            ...zones.map((z) => ({
                                value: String(z.id),
                                label: z.name,
                            })),
                        ]}
                    />
                    <AppDatePicker
                        id="shift_date"
                        label="Date"
                        value={form.data.shift_date}
                        onChange={(val) => form.setData('shift_date', val)}
                        error={form.errors.shift_date}
                        required
                    />
                    <AppDatePicker
                        id="scheduled_start_at"
                        label="Start"
                        withTime
                        value={form.data.scheduled_start_at}
                        onChange={(val) =>
                            form.setData('scheduled_start_at', val)
                        }
                        error={form.errors.scheduled_start_at}
                        required
                    />
                    <AppDatePicker
                        id="scheduled_end_at"
                        label="End"
                        withTime
                        value={form.data.scheduled_end_at}
                        onChange={(val) =>
                            form.setData('scheduled_end_at', val)
                        }
                        error={form.errors.scheduled_end_at}
                        required
                    />
                    <div className="sm:col-span-5">
                        <AppButton type="submit" loading={form.processing}>
                            Schedule Shift
                        </AppButton>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
