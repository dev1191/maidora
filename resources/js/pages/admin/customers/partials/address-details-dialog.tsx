import { AppButton } from "@/components/app-button";
import { AppDialog } from "@/components/app-dialog";
import { AppMap } from "@/components/app-map";
import { Badge } from "@/components/ui/badge";
import { type CustomerAddress, getHomeProfileEntries } from "./customer-types";

export function AddressDetailsDialog({
    address,
    onClose,
}: {
    address: CustomerAddress | null;
    onClose: () => void;
}) {
    const profileEntries = getHomeProfileEntries(address?.home_profile ?? null);

    return (
        <AppDialog
            open={address !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
            title={address?.label ?? "Address Details"}
            description={address?.address_text}
            className="sm:max-w-xl"
            footer={
                <AppButton type="button" variant="outline" onClick={onClose}>
                    Close
                </AppButton>
            }
        >
            {address && (
                <div className="space-y-4 text-sm">
                    <AppMap
                        latitude={address.latitude}
                        longitude={address.longitude}
                        label={address.label}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline">
                            {address.zone_name ?? "Out of zone"}
                        </Badge>
                        {address.is_default && (
                            <Badge variant="secondary">Default</Badge>
                        )}
                    </div>
                    {address.instructions && (
                        <div>
                            <p className="text-xs font-medium text-muted-foreground">
                                Instructions
                            </p>
                            <p className="mt-0.5 text-foreground">
                                {address.instructions}
                            </p>
                        </div>
                    )}
                    {profileEntries.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 rounded-[10px] border border-border p-3 text-xs sm:grid-cols-3">
                            {profileEntries.map((entry) => (
                                <div key={entry.label}>
                                    <span className="text-muted-foreground">
                                        {entry.label}:{" "}
                                    </span>
                                    <span className="font-medium text-foreground">
                                        {entry.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                    {address.home_profile?.notes && (
                        <div>
                            <p className="text-xs font-medium text-muted-foreground">
                                Notes
                            </p>
                            <p className="mt-0.5 text-foreground">
                                {address.home_profile.notes}
                            </p>
                        </div>
                    )}
                </div>
            )}
        </AppDialog>
    );
}
