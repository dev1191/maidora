import { useForm } from '@inertiajs/react';
import { type SyntheticEvent } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { store, update } from '@/routes/admin/notification-templates';

export type NotificationTemplateItem = {
    id: number;
    key: string;
    name: string;
    channel: 'email' | 'push' | 'sms' | 'in_app';
    subject: string | null;
    body: string;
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
    const form = useForm({
        key: editing?.key ?? '',
        name: editing?.name ?? '',
        channel: editing?.channel ?? 'email',
        subject: editing?.subject ?? '',
        body: editing?.body ?? '',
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
            subject: form.data.subject || null,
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
            className="sm:!max-w-2xl"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="rounded-lg border bg-muted/40 p-3 text-sm">
                    <p className="mb-1 text-xs font-medium text-muted-foreground">
                        Message Preview (
                        {CHANNEL_LABELS[form.data.channel] ?? form.data.channel}
                        )
                    </p>
                    {form.data.subject && (
                        <p className="font-semibold">{form.data.subject}</p>
                    )}
                    <p className="whitespace-pre-wrap text-muted-foreground">
                        {form.data.body || 'Enter a message body to preview...'}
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
                        error={form.errors.channel}
                    >
                        {channels.map((ch) => (
                            <option key={ch} value={ch}>
                                {CHANNEL_LABELS[ch] ?? ch}
                            </option>
                        ))}
                    </AppSelect>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <AppInput
                        label="Subject (optional for SMS / Push)"
                        placeholder="Booking #{{booking_number}} confirmed"
                        value={form.data.subject}
                        onChange={(e) =>
                            form.setData('subject', e.target.value)
                        }
                        error={form.errors.subject}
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
                        Body
                    </label>
                    <textarea
                        rows={5}
                        value={form.data.body}
                        onChange={(e) => form.setData('body', e.target.value)}
                        className="focus:border-brand-500 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
                        placeholder="Hi {{customer_name}}, ..."
                        required
                    />
                    {form.errors.body && (
                        <p className="mt-1 text-xs text-red-600">
                            {form.errors.body}
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                        <input
                            type="checkbox"
                            checked={form.data.is_active}
                            onChange={(e) =>
                                form.setData('is_active', e.target.checked)
                            }
                            className="text-brand-600 h-4 w-4 rounded border-neutral-300"
                        />
                        Active
                    </label>

                    <AppButton type="submit" disabled={form.processing}>
                        {editing ? 'Update Template' : 'Create Template'}
                    </AppButton>
                </div>
            </form>
        </AppDrawer>
    );
}
