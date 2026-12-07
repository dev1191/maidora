import { Head, router } from '@inertiajs/react';
import { Mail, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import {
    destroy,
    index as templatesIndex,
    toggle,
} from '@/routes/admin/notification-templates';
import {
    CHANNEL_LABELS,
    type NotificationTemplateItem,
    TemplateForm,
} from './partials/template-form';

type Props = {
    templates: NotificationTemplateItem[];
    filters: {
        search: string;
        channel: string;
    };
    channels: string[];
};

export default function AdminNotificationTemplates({
    templates,
    filters,
    channels,
}: Props) {
    const [search, setSearch] = useState(filters.search);
    const [channelFilter, setChannelFilter] = useState(filters.channel);
    const [editing, setEditing] = useState<NotificationTemplateItem | null>(
        null,
    );
    const [showForm, setShowForm] = useState(false);

    function applyFilters(nextSearch = search, nextChannel = channelFilter) {
        router.get(
            templatesIndex.url({
                query: {
                    search: nextSearch || undefined,
                    channel: nextChannel || undefined,
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    }

    function openCreate() {
        setEditing(null);
        setShowForm(true);
    }

    function openEdit(item: NotificationTemplateItem) {
        setEditing(item);
        setShowForm(true);
    }

    return (
        <div className="space-y-6 p-6">
            <Head title="Notification Templates" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="flex items-center gap-2 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                        <Mail className="text-brand-500 h-5 w-5" />
                        Notification Templates
                    </h1>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                        Manage email, push, SMS, and in-app notification
                        templates with <code>{'{{variable}}'}</code>{' '}
                        placeholders.
                    </p>
                </div>

                <AppButton type="button" onClick={openCreate}>
                    <Plus className="mr-1.5 h-4 w-4" />
                    New Template
                </AppButton>
            </div>

            <div className="flex flex-wrap items-end gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="min-w-[220px] flex-1">
                    <AppInput
                        label="Search"
                        placeholder="Search by key, name, or subject..."
                        value={search}
                        onChange={(e) => {
                            const val = e.target.value;
                            setSearch(val);
                            applyFilters(val, channelFilter);
                        }}
                    />
                </div>
                <div className="w-48">
                    <AppSelect
                        label="Channel"
                        value={channelFilter}
                        onValueChange={(val) => {
                            setChannelFilter(val);
                            applyFilters(search, val);
                        }}
                    >
                        <option value="">All channels</option>
                        {channels.map((ch) => (
                            <option key={ch} value={ch}>
                                {CHANNEL_LABELS[ch] ?? ch}
                            </option>
                        ))}
                    </AppSelect>
                </div>
            </div>

            {showForm && (
                <TemplateForm
                    key={editing?.id ?? 'new'}
                    editing={editing}
                    channels={channels}
                    onCancel={() => {
                        setShowForm(false);
                        setEditing(null);
                    }}
                    onSuccess={() => {
                        setShowForm(false);
                        setEditing(null);
                    }}
                />
            )}

            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-500 uppercase dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                        <tr>
                            <th className="px-4 py-3">Key / Name</th>
                            <th className="px-4 py-3">Channel</th>
                            <th className="px-4 py-3">Subject</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                        {templates.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-4 py-8 text-center text-neutral-500"
                                >
                                    No notification templates found.
                                </td>
                            </tr>
                        ) : (
                            templates.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/40"
                                >
                                    <td className="px-4 py-3">
                                        <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                            {item.name}
                                        </div>
                                        <div className="font-mono text-xs text-neutral-500">
                                            {item.key}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                                            {CHANNEL_LABELS[item.channel] ??
                                                item.channel}
                                        </span>
                                    </td>
                                    <td className="max-w-xs truncate px-4 py-3 text-neutral-600 dark:text-neutral-300">
                                        {item.subject || '—'}
                                    </td>
                                    <td className="px-4 py-3">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.patch(
                                                    toggle.url(item.id),
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    item.is_active
                                                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                        : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                                                }`}
                                            >
                                                {item.is_active
                                                    ? 'Active'
                                                    : 'Inactive'}
                                            </span>
                                        </button>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(item)}
                                                className="rounded p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                                                title="Edit"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (
                                                        confirm(
                                                            `Delete template "${item.key}"?`,
                                                        )
                                                    ) {
                                                        router.delete(
                                                            destroy.url(
                                                                item.id,
                                                            ),
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        );
                                                    }
                                                }}
                                                className="rounded p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                                                title="Delete"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
