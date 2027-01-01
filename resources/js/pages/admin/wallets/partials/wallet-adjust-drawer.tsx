import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { type FormEvent, useEffect } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { adjust } from '@/routes/admin/wallets';
import type { WalletRow } from './wallet-types';

export function WalletAdjustDrawer({
    wallet,
    onClose,
}: {
    wallet: WalletRow | null;
    onClose: () => void;
}) {
    const { t } = useTranslation('admin');
    const form = useForm({
        direction: 'credit',
        amount: '',
        reason: '',
    });

    useEffect(() => {
        if (!wallet) {
            return;
        }
        form.reset();
        form.clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [wallet?.id]);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!wallet) {
            return;
        }

        form.post(adjust.url(wallet.id), {
            preserveScroll: true,
            onSuccess: () => onClose(),
        });
    }

    return (
        <AppDrawer
            open={wallet !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
            title={
                wallet
                    ? t('wallets.adjust.title', { name: wallet.customer_name })
                    : t('wallets.adjust.title_fallback')
            }
            description={
                wallet
                    ? t('wallets.adjust.description', {
                          currency: wallet.currency,
                          balance: wallet.balance.toFixed(2),
                      })
                    : undefined
            }
            footer={
                <div className="flex items-center justify-end gap-2">
                    <AppButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                    >
                        {t('wallets.adjust.btn_cancel')}
                    </AppButton>
                    <AppButton
                        type="submit"
                        form="wallet-adjust-form"
                        loading={form.processing}
                    >
                        {t('wallets.adjust.btn_apply')}
                    </AppButton>
                </div>
            }
        >
            <form
                id="wallet-adjust-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
            >
                <AppSelect
                    label={t('wallets.adjust.label_direction')}
                    value={form.data.direction}
                    onValueChange={(value) => form.setData('direction', value)}
                    options={[
                        {
                            label: t('wallets.adjust.option_credit'),
                            value: 'credit',
                        },
                        {
                            label: t('wallets.adjust.option_debit'),
                            value: 'debit',
                        },
                    ]}
                    error={form.errors.direction}
                />
                <AppInput
                    label={t('wallets.adjust.label_amount')}
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder={t('wallets.adjust.placeholder_amount')}
                    value={form.data.amount}
                    onChange={(e) => form.setData('amount', e.target.value)}
                    error={form.errors.amount}
                    required
                />
                <AppInput
                    label={t('wallets.adjust.label_reason')}
                    placeholder={t('wallets.adjust.placeholder_reason')}
                    value={form.data.reason}
                    onChange={(e) => form.setData('reason', e.target.value)}
                    error={form.errors.reason}
                    required
                />
            </form>
        </AppDrawer>
    );
}
