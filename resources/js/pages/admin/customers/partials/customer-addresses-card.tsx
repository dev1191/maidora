import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { AddressDetailsDialog } from './address-details-dialog';
import { type CustomerAddress, getHomeProfileEntries } from './customer-types';

export function CustomerAddressesCard({
    addresses,
}: {
    addresses: CustomerAddress[];
}) {
    const [selectedAddress, setSelectedAddress] =
        useState<CustomerAddress | null>(null);

    return (
        <>
            <section className="case-card" aria-labelledby="addresses-title">
                <div className="case-card-head">
                    <div className="case-card-heading">
                        <h2 className="case-card-title" id="addresses-title">
                            Saved Addresses
                        </h2>
                    </div>
                </div>

                {addresses.length === 0 ? (
                    <p className="case-empty">No saved addresses.</p>
                ) : (
                    <div className="case-list">
                        {addresses.map((addr) => {
                            const profileEntries = getHomeProfileEntries(
                                addr.home_profile,
                            );
                            const activePrefs = addr.home_preferences
                                ? Object.entries(addr.home_preferences).filter(
                                      ([, enabled]) => enabled,
                                  )
                                : [];

                            return (
                                <div key={addr.id} className="case-row">
                                    <div className="case-row-body">
                                        <div className="case-row-title">
                                            <span>{addr.label}</span>
                                            {addr.is_default && (
                                                <Badge variant="secondary">
                                                    Default
                                                </Badge>
                                            )}
                                        </div>
                                        <p className="case-row-meta">
                                            <span>
                                                {addr.address_text} (
                                                {addr.latitude},{' '}
                                                {addr.longitude})
                                            </span>
                                        </p>
                                        {addr.instructions && (
                                            <p className="case-row-reason">
                                                Instructions:{' '}
                                                {addr.instructions}
                                            </p>
                                        )}
                                        {profileEntries.length > 0 && (
                                            <p className="case-row-meta">
                                                {profileEntries.map((entry) => (
                                                    <span key={entry.label}>
                                                        {entry.label}:{' '}
                                                        {entry.value}
                                                    </span>
                                                ))}
                                            </p>
                                        )}
                                        {activePrefs.length > 0 && (
                                            <div className="mt-1 flex flex-wrap gap-1.5">
                                                {activePrefs.map(([key]) => (
                                                    <Badge
                                                        key={key}
                                                        variant="secondary"
                                                    >
                                                        {key.replaceAll(
                                                            '_',
                                                            ' ',
                                                        )}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="case-row-actions">
                                        <Badge variant="outline">
                                            {addr.zone_name ?? 'Out of zone'}
                                        </Badge>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            icon={<MapPin />}
                                            onClick={() =>
                                                setSelectedAddress(addr)
                                            }
                                        >
                                            View Details
                                        </AppButton>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            <AddressDetailsDialog
                address={selectedAddress}
                onClose={() => setSelectedAddress(null)}
            />
        </>
    );
}
