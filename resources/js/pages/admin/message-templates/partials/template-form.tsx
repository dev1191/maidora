import { useForm } from '@inertiajs/react';
import { type SyntheticEvent, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import {
    AppLocaleTabs,
    type TranslatableValue,
} from '@/components/app-locale-tabs';
import { AppSelect } from '@/components/app-select';
import { AppToggleGroup } from '@/components/app-toggle-group';
import type { SupportedLocale } from '@/i18n';
import { store, update } from '@/routes/admin/message-templates';

export type NotificationTemplateItem = {
    id: number;
    key: string;
    name: string;
    channel: 'email' | 'push' | 'sms' | 'in_app';
    subject: string | null;
    subject_translations?: Record<string, string>;
    body: string;
    body_translations?: Record<string, string>;
    variables: string[];
    is_active: boolean;
    updated_at: string | null;
};

export const CHANNEL_LABELS: Record<string, string> = {
    email: 'Email',
    push: 'Push',
    sms: 'SMS',
    in_app: 'In-App',
};

type Props = {
    editing: NotificationTemplateItem | null;
    channels: string[];
    onCancel: () => void;
    onSuccess: () => void;
};

export function TemplateForm({
    editing,
    channels,
    onCancel,
    onSuccess,
}: Props) {
    const [activeLocale, setActiveLocale] = useState<SupportedLocale>('en');
    const form = useForm<{
        key: string;
        name: string;
        channel: string;
        subject: TranslatableValue;
        body: TranslatableValue;
        variables_text: string;
        is_active: boolean;
    }>({
        key: editing?.key ?? '',
        name: editing?.name ?? '',
        channel: editing?.channel ?? 'email',
        subject: {
            en: editing?.subject_translations?.en ?? editing?.subject ?? '',
            hi: editing?.subject_translations?.hi ?? '',
        },
        body: {
            en: editing?.body_translations?.en ?? editing?.body ?? '',
            hi: editing?.body_translations?.hi ?? '',
        },
        variables_text: editing ? editing.variables.join(', ') : '',
        is_active: editing?.is_active ?? true,
    });

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        const variables = form.data.variables_text
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean);

        form.transform(() => ({
            key: form.data.key,
            name: form.data.name,
            channel: form.data.channel,
            subject: form.data.subject,
            body: form.data.body,
            variables,
            is_active: form.data.is_active,
        }));

        if (editing) {
            form.put(update.url(editing.id), {
                preserveScroll: true,
                onSuccess: () => {
                    onSuccess();
                },
            });
            return;
        }

        form.post(store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onSuccess();
            },
        });
    }

    return (
        <AppDrawer
            open
            onOpenChange={(open) => {
                if (!open) {
                    onCancel();
                }
            }}
            title={editing ? `Edit ${editing.name}` : 'Create Message Template'}
            description="Configure template content and preview how it will appear."
            className="sm:!max-w-4xl"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                    <AppLocaleTabs
                        value={activeLocale}
                        onChange={setActiveLocale}
                    />
                </div>
                <div className="rounded-lg border bg-muted/40 p-3 text-sm">
                    <p className="mb-1 text-xs font-medium text-muted-foreground">
                        Message Preview (
                        {CHANNEL_LABELS[form.data.channel] ?? form.data.channel}
                        {' · '}
                        {activeLocale.toUpperCase()})
                    </p>
                    {form.data.subject[activeLocale] && (
                        <p className="font-semibold">
                            {form.data.subject[activeLocale]}
                        </p>
                    )}
                    <p className="whitespace-pre-wrap text-muted-foreground">
                        {form.data.body[activeLocale] ||
                            'Enter a message body to preview...'}
                    </p>
                </div>
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        {editing
                            ? `Edit Template: ${editing.key}`
                            : 'Create Notification Template'}
                    </h2>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="text-sm text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
                    >
                        Cancel
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <AppInput
                        label="Template Key"
                        placeholder="e.g. booking.confirmed"
                        value={form.data.key}
                        onChange={(e) => form.setData('key', e.target.value)}
                        error={form.errors.key}
                        required
                    />
                    <AppInput
                        label="Name"
                        placeholder="Booking Confirmed"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        error={form.errors.name}
                        required
                    />
                    <AppSelect
                        label="Channel"
                        value={form.data.channel}
                        onValueChange={(val) =>
                            form.setData(
                                'channel',
                                val as NotificationTemplateItem['channel'],
                            )
                        }
                        options={channels.map((ch) => ({
                            label: CHANNEL_LABELS[ch] ?? ch,
                            value: ch,
                        }))}
                        error={form.errors.channel}
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <AppInput
                        label={`Subject (${activeLocale.toUpperCase()}, optional for SMS / Push)`}
                        placeholder="Booking #{{booking_number}} confirmed"
                        value={form.data.subject[activeLocale] ?? ''}
                        onChange={(e) =>
                            form.setData('subject', {
                                ...form.data.subject,
                                [activeLocale]: e.target.value,
                            })
                        }
                        error={
                            (form.errors as Record<string, string | undefined>)[
                                `subject.${activeLocale}`
                            ] ?? form.errors.subject
                        }
                    />
                    <AppInput
                        label="Variables (comma-separated)"
                        placeholder="customer_name, booking_number, service_name"
                        value={form.data.variables_text}
                        onChange={(e) =>
                            form.setData('variables_text', e.target.value)
                        }
                        error={
                            (form.errors as Record<string, string | undefined>)
                                .variables
                        }
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {`Body (${activeLocale.toUpperCase()})`}
                    </label>
                    <textarea
                        rows={5}
                        value={form.data.body[activeLocale] ?? ''}
                        onChange={(e) =>
                            form.setData('body', {
                                ...form.data.body,
                                [activeLocale]: e.target.value,
                            })
                        }
                        className="focus:border-brand-500 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
                        placeholder="Hi {{customer_name}}, ..."
                        required={activeLocale === 'en'}
                    />
                    {((form.errors as Record<string, string | undefined>)[
                        `body.${activeLocale}`
                    ] ??
                        form.errors.body) && (
                        <p className="mt-1 text-xs text-red-600">
                            {(
                                form.errors as Record<
                                    string,
                                    string | undefined
                                >
                            )[`body.${activeLocale}`] ?? form.errors.body}
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-between pt-2">
                    <AppToggleGroup
                        value={form.data.is_active ? 'active' : 'inactive'}
                        onValueChange={(val) =>
                            form.setData('is_active', val === 'active')
                        }
                        options={[
                            { label: 'Active', value: 'active' },
                            { label: 'Inactive', value: 'inactive' },
                        ]}
                    />

                    <AppButton type="submit" disabled={form.processing}>
                        {editing ? 'Update Template' : 'Create Template'}
                    </AppButton>
                </div>
            </form>
        </AppDrawer>
    );
}
