import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import { AppButton } from "@/components/app-button";
import { AppDrawer } from "@/components/app-drawer";
import { AppInput } from "@/components/app-input";
import { AppSelect } from "@/components/app-select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { store, update } from "@/routes/admin/compensation-plans";
import { formatBps, formatMinor, type PlanRow } from "./compensation-types";

type Props = {
    open: boolean;
    plan: PlanRow | null;
    payModels: string[];
    onClose: () => void;
};

export function PlanFormDrawer({ open, plan, payModels, onClose }: Props) {
    const form = useForm({
        code: "",
        name: "",
        description: "",
        pay_model: payModels[0] ?? "hybrid",
        currency: "INR",
        hourly_rate_minor: 0,
        per_booking_flat_minor: 0,
        per_booking_percent_bps: 0,
        per_shift_flat_minor: 0,
        tier_rank: 0,
        min_bookings_30d: "",
        min_rating: "",
        active: true,
    });

    useEffect(() => {
        if (plan) {
            form.setData({
                code: plan.code,
                name: plan.name,
                description: plan.description ?? "",
                pay_model: plan.pay_model,
                currency: plan.currency,
                hourly_rate_minor: plan.hourly_rate_minor,
                per_booking_flat_minor: plan.per_booking_flat_minor,
                per_booking_percent_bps: plan.per_booking_percent_bps,
                per_shift_flat_minor: plan.per_shift_flat_minor,
                tier_rank: plan.tier_rank ?? 0,
                min_bookings_30d:
                    plan.min_bookings_30d != null
                        ? String(plan.min_bookings_30d)
                        : "",
                min_rating:
                    plan.min_rating != null ? String(plan.min_rating) : "",
                active: plan.active,
            });
        } else {
            form.reset();
        }
    }, [plan, open]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (plan) {
            form.put(update.url(plan.id), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
            return;
        }

        form.post(store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onClose();
            },
        });
    }

    const currency = form.data.currency || "INR";

    return (
        <AppDrawer
            open={open}
            onOpenChange={(next) => {
                if (!next) {
                    onClose();
                }
            }}
            title={
                plan ? `Edit Plan · ${plan.name}` : "Create Compensation Plan"
            }
            description="Amounts are in minor units (1000 = 10.00). Percentages are in basis points (1000 bps = 10%)."
            className="w-full sm:max-w-2xl!"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label="Code"
                        placeholder="SILVER"
                        value={form.data.code}
                        onChange={(e) => form.setData("code", e.target.value)}
                        error={form.errors.code}
                        required
                    />
                    <AppInput
                        label="Name"
                        placeholder="Silver Plan"
                        value={form.data.name}
                        onChange={(e) => form.setData("name", e.target.value)}
                        error={form.errors.name}
                        required
                    />
                    <AppSelect
                        label="Pay Model"
                        value={form.data.pay_model}
                        onValueChange={(value) =>
                            form.setData("pay_model", value)
                        }
                        options={payModels.map((model) => ({
                            value: model,
                            label: model.replaceAll("_", " ").toUpperCase(),
                        }))}
                        error={form.errors.pay_model}
                    />
                    <AppInput
                        label="Currency"
                        placeholder="INR"
                        maxLength={3}
                        value={form.data.currency}
                        onChange={(e) =>
                            form.setData(
                                "currency",
                                e.target.value.toUpperCase(),
                            )
                        }
                        error={form.errors.currency}
                        required
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label="Hourly Rate (minor)"
                        type="number"
                        min="0"
                        value={String(form.data.hourly_rate_minor)}
                        onChange={(e) =>
                            form.setData(
                                "hourly_rate_minor",
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={`= ${formatMinor(form.data.hourly_rate_minor, currency)} / hr`}
                        error={form.errors.hourly_rate_minor}
                    />
                    <AppInput
                        label="Per Shift Flat (minor)"
                        type="number"
                        min="0"
                        value={String(form.data.per_shift_flat_minor)}
                        onChange={(e) =>
                            form.setData(
                                "per_shift_flat_minor",
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={`= ${formatMinor(form.data.per_shift_flat_minor, currency)} / shift`}
                        error={form.errors.per_shift_flat_minor}
                    />
                    <AppInput
                        label="Per Booking Flat (minor)"
                        type="number"
                        min="0"
                        value={String(form.data.per_booking_flat_minor)}
                        onChange={(e) =>
                            form.setData(
                                "per_booking_flat_minor",
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={`= ${formatMinor(form.data.per_booking_flat_minor, currency)} / booking`}
                        error={form.errors.per_booking_flat_minor}
                    />
                    <AppInput
                        label="Per Booking % (bps)"
                        type="number"
                        min="0"
                        max="10000"
                        value={String(form.data.per_booking_percent_bps)}
                        onChange={(e) =>
                            form.setData(
                                "per_booking_percent_bps",
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={`= ${formatBps(form.data.per_booking_percent_bps)} of booking total`}
                        error={form.errors.per_booking_percent_bps}
                    />
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="plan-description">
                        Description (shown in worker app)
                    </Label>
                    <Textarea
                        id="plan-description"
                        rows={3}
                        placeholder="e.g. Priority dispatch + ₹15 bonus per booking"
                        value={form.data.description}
                        onChange={(e) =>
                            form.setData("description", e.target.value)
                        }
                    />
                    {form.errors.description && (
                        <p className="text-xs text-destructive">
                            {form.errors.description}
                        </p>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <AppInput
                        label="Tier Rank"
                        type="number"
                        min="0"
                        value={String(form.data.tier_rank)}
                        onChange={(e) =>
                            form.setData(
                                "tier_rank",
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText="Higher = better tier"
                        error={form.errors.tier_rank}
                    />
                    <AppInput
                        label="Min Bookings (30d)"
                        type="number"
                        min="0"
                        placeholder="Optional"
                        value={form.data.min_bookings_30d}
                        onChange={(e) =>
                            form.setData("min_bookings_30d", e.target.value)
                        }
                        error={form.errors.min_bookings_30d}
                    />
                    <AppInput
                        label="Min Rating"
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        placeholder="Optional"
                        value={form.data.min_rating}
                        onChange={(e) =>
                            form.setData("min_rating", e.target.value)
                        }
                        error={form.errors.min_rating}
                    />
                </div>

                <label className="flex items-center gap-2 text-sm">
                    <Checkbox
                        checked={form.data.active}
                        onCheckedChange={(checked) =>
                            form.setData("active", checked === true)
                        }
                    />
                    Active (available for worker assignments)
                </label>

                <div className="flex justify-end gap-2 pt-2">
                    <AppButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={form.processing}
                    >
                        Cancel
                    </AppButton>
                    <AppButton type="submit" disabled={form.processing}>
                        {plan ? "Save Changes" : "Create Plan"}
                    </AppButton>
                </div>
            </form>
        </AppDrawer>
    );
}
