import { AppInput } from '@/components/app-input';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export type BookingSettingsData = {
    min_lead_time_minutes: number;
    cancellation_cutoff_minutes: number;
    reschedule_cutoff_minutes: number;
    offer_expiry_seconds: number;
    max_dispatch_rounds: number;
    quote_expiry_minutes: number;
    scheduled_dispatch_lead_minutes: number;
    booking_reminder_minutes: number;
};

type Props<T extends BookingSettingsData> = {
    data: T;
    setData: <K extends keyof BookingSettingsData>(
        key: K,
        value: BookingSettingsData[K],
    ) => void;
    errors: Partial<Record<keyof BookingSettingsData, string>>;
};

export function BookingSettingsTab<T extends BookingSettingsData>({
    data,
    setData,
    errors,
}: Props<T>) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Booking &amp; Dispatch Defaults</CardTitle>
                <CardDescription>
                    Platform-wide timing defaults for quotes, cancellations, and
                    dispatch rounds.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
                <AppInput
                    id="min_lead_time_minutes"
                    type="number"
                    label="Min Lead Time (mins)"
                    value={data.min_lead_time_minutes}
                    onChange={(e) =>
                        setData('min_lead_time_minutes', Number(e.target.value))
                    }
                    error={errors.min_lead_time_minutes}
                />

                <AppInput
                    id="cancellation_cutoff_minutes"
                    type="number"
                    label="Cancellation Cutoff (mins)"
                    value={data.cancellation_cutoff_minutes}
                    onChange={(e) =>
                        setData(
                            'cancellation_cutoff_minutes',
                            Number(e.target.value),
                        )
                    }
                    error={errors.cancellation_cutoff_minutes}
                />

                <AppInput
                    id="reschedule_cutoff_minutes"
                    type="number"
                    label="Reschedule Cutoff (mins)"
                    value={data.reschedule_cutoff_minutes}
                    onChange={(e) =>
                        setData(
                            'reschedule_cutoff_minutes',
                            Number(e.target.value),
                        )
                    }
                    error={errors.reschedule_cutoff_minutes}
                />

                <AppInput
                    id="offer_expiry_seconds"
                    type="number"
                    label="Offer Timeout (seconds)"
                    value={data.offer_expiry_seconds}
                    onChange={(e) =>
                        setData('offer_expiry_seconds', Number(e.target.value))
                    }
                    error={errors.offer_expiry_seconds}
                />

                <AppInput
                    id="max_dispatch_rounds"
                    type="number"
                    label="Max Dispatch Rounds"
                    value={data.max_dispatch_rounds}
                    onChange={(e) =>
                        setData('max_dispatch_rounds', Number(e.target.value))
                    }
                    error={errors.max_dispatch_rounds}
                />

                <AppInput
                    id="quote_expiry_minutes"
                    type="number"
                    label="Quote Expiry (mins)"
                    value={data.quote_expiry_minutes}
                    onChange={(e) =>
                        setData('quote_expiry_minutes', Number(e.target.value))
                    }
                    error={errors.quote_expiry_minutes}
                />
                <AppInput
                    id="scheduled_dispatch_lead_minutes"
                    type="number"
                    label="Scheduled Dispatch Lead (mins)"
                    value={data.scheduled_dispatch_lead_minutes ?? 120}
                    onChange={(e) =>
                        setData(
                            'scheduled_dispatch_lead_minutes',
                            Number(e.target.value),
                        )
                    }
                    error={errors.scheduled_dispatch_lead_minutes}
                />
                <AppInput
                    id="booking_reminder_minutes"
                    type="number"
                    label="Booking Reminder (mins before)"
                    value={data.booking_reminder_minutes ?? 30}
                    onChange={(e) =>
                        setData(
                            'booking_reminder_minutes',
                            Number(e.target.value),
                        )
                    }
                    error={errors.booking_reminder_minutes}
                />
            </CardContent>
        </Card>
    );
}
