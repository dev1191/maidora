import { useForm } from '@inertiajs/react';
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
            title={wallet ? `Adjust ${wallet.customer_name}` : 'Adjust Wallet'}
            description={
                wallet
                    ? `Current balance: ${wallet.currency} ${wallet.balance.toFixed(2)}. Customer receives a Firebase push notification.`
                    : undefined
            }
            footer={
                <div className="flex items-center justify-end gap-2">
                    <AppButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancel
                    </AppButton>
                    <AppButton
                        type="submit"
                        form="wallet-adjust-form"
                        loading={form.processing}
                    >
                        Apply Adjustment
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
                    label="Direction"
                    value={form.data.direction}
                    onValueChange={(value) => form.setData('direction', value)}
                    options={[
                        { label: 'Credit (Add)', value: 'credit' },
                        { label: 'Debit (Deduct)', value: 'debit' },
                    ]}
                    error={form.errors.direction}
                />
                <AppInput
                    label="Amount"
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="100.00"
                    value={form.data.amount}
                    onChange={(e) => form.setData('amount', e.target.value)}
                    error={form.errors.amount}
                    required
                />
                <AppInput
                    label="Audit Reason"
                    placeholder="Refund goodwill credit..."
                    value={form.data.reason}
                    onChange={(e) => form.setData('reason', e.target.value)}
                    error={form.errors.reason}
                    required
                />
            </form>
        </AppDrawer>
    );
}
