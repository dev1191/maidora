import { useForm } from "@inertiajs/react";
import { AppButton } from "@/components/app-button";
import { AppDateRangePicker } from "@/components/app-date-range";
import { AppInput } from "@/components/app-input";
import { AppSelect } from "@/components/app-select";
import InputError from "@/components/input-error";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { store } from "@/routes/admin/payout-periods";

export function OpenPeriodForm({
    zones,
}: {
    zones: { id: number; name: string }[];
}) {
    const form = useForm({
        name: "",
        period_start_date: "",
        period_end_date: "",
        zone_id: "",
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle>Open New Payout Period</CardTitle>
            </CardHeader>
            <CardContent>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.post(store.url(), {
                            preserveScroll: true,
                            onSuccess: () => form.reset("name"),
                        });
                    }}
                    className="grid gap-4 sm:grid-cols-3"
                >
                    <AppInput
                        id="name"
                        label="Period Name"
                        value={form.data.name}
                        onChange={(e) => form.setData("name", e.target.value)}
                        error={form.errors.name}
                        placeholder="Week 48 Settlement"
                        required
                    />
                    <div className="grid gap-1">
                        <AppDateRangePicker
                            id="period_range"
                            label="Period Dates"
                            value={{
                                from: form.data.period_start_date,
                                to: form.data.period_end_date,
                            }}
                            onChange={({ from, to }) => {
                                form.setData({
                                    ...form.data,
                                    period_start_date: from,
                                    period_end_date: to,
                                });
                            }}
                            clearable={false}
                        />
                        {(form.errors.period_start_date ||
                            form.errors.period_end_date) && (
                            <InputError
                                message={
                                    form.errors.period_start_date ??
                                    form.errors.period_end_date
                                }
                            />
                        )}
                    </div>
                    <AppSelect
                        label="Zone Scope"
                        value={form.data.zone_id || "all"}
                        onValueChange={(value) =>
                            form.setData(
                                "zone_id",
                                value === "all" ? "" : value,
                            )
                        }
                        placeholder="All Zones"
                        error={form.errors.zone_id}
                        options={[
                            { value: "all", label: "All Zones" },
                            ...zones.map((z) => ({
                                value: String(z.id),
                                label: z.name,
                            })),
                        ]}
                    />
                    <div className="flex items-center gap-2 sm:col-span-3">
                        <AppButton type="submit" loading={form.processing}>
                            Open Period
                        </AppButton>
                        <AppButton
                            type="button"
                            variant="outline"
                            onClick={() => {
                                form.reset();
                                form.clearErrors();
                            }}
                        >
                            Reset
                        </AppButton>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
