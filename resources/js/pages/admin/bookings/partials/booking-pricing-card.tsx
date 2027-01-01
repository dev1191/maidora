import { Receipt } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import {
    type BookingDetail,
    formatBookingMoney,
    humanizeLabel,
} from './booking-types';

export function BookingPricingCard({ booking }: { booking: BookingDetail }) {
    const { t } = useTranslation('admin');
    const snapshot = booking.pricing_snapshot ?? {};
    const platformFee = Number(snapshot.platform_fee ?? 0);
    const zoneAdjustment = Number(snapshot.zone_adjustment ?? 0);
    const taxRate = snapshot.tax_rate ?? snapshot.tax_rate_percent ?? null;
    const taxLabelParts = [
        snapshot.tax_label || 'Tax',
        taxRate !== null && taxRate !== undefined && `${taxRate}` !== ''
            ? `(${taxRate}%)`
            : null,
        snapshot.tax_mode ? `· ${humanizeLabel(snapshot.tax_mode)}` : null,
    ].filter(Boolean);

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <Receipt className="h-4 w-4 text-muted-foreground" />
                    {t('bookings.pricing.title')}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
                {booking.items.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        {t('bookings.pricing.empty')}
                    </p>
                ) : (
                    <div className="divide-y divide-border rounded-lg border border-border">
                        {booking.items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 px-4 py-3"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {item.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground tabular-nums">
                                        {humanizeLabel(item.item_type)} ·{' '}
                                        {item.duration_minutes} min ×{' '}
                                        {item.quantity}
                                    </p>
                                </div>
                                <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
                                    {formatBookingMoney(
                                        booking.currency,
                                        item.total_price,
                                    )}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                <div className="space-y-2 rounded-lg border border-border bg-card p-4 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                        <span>{t('bookings.pricing.subtotal')}</span>
                        <span className="tabular-nums">
                            {formatBookingMoney(
                                booking.currency,
                                booking.subtotal,
                            )}
                        </span>
                    </div>

                    {zoneAdjustment !== 0 && (
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t('bookings.pricing.zone_adjustment')}</span>
                            <span className="tabular-nums">
                                {zoneAdjustment > 0 ? '+' : ''}
                                {formatBookingMoney(
                                    booking.currency,
                                    zoneAdjustment,
                                )}
                            </span>
                        </div>
                    )}

                    {booking.addon_total > 0 && (
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t('bookings.pricing.add_ons')}</span>
                            <span className="tabular-nums">
                                {formatBookingMoney(
                                    booking.currency,
                                    booking.addon_total,
                                )}
                            </span>
                        </div>
                    )}

                    {booking.discount_total > 0 && (
                        <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                            <span>
                                {t('bookings.pricing.discount')}
                                {snapshot.coupon_code
                                    ? ` (${snapshot.coupon_code})`
                                    : ''}
                            </span>
                            <span className="tabular-nums">
                                -
                                {formatBookingMoney(
                                    booking.currency,
                                    booking.discount_total,
                                )}
                            </span>
                        </div>
                    )}

                    {platformFee > 0 && (
                        <div className="flex justify-between text-muted-foreground">
                            <span>{t('bookings.pricing.platform_fee')}</span>
                            <span className="tabular-nums">
                                {formatBookingMoney(
                                    booking.currency,
                                    platformFee,
                                )}
                            </span>
                        </div>
                    )}

                    <div className="flex justify-between text-muted-foreground">
                        <span>{taxLabelParts.join(' ')}</span>
                        <span className="tabular-nums">
                            {formatBookingMoney(
                                booking.currency,
                                booking.tax_total,
                            )}
                        </span>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-border pt-3 text-base font-semibold text-foreground">
                        <span>{t('bookings.pricing.total')}</span>
                        <span className="tabular-nums">
                            {formatBookingMoney(
                                booking.currency,
                                booking.total_amount,
                            )}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
