import { Head, router } from '@inertiajs/react';
import { Mail, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AppSelect } from '@/components/app-select';
import {
    destroy,
    index as templatesIndex,
    toggle,
} from '@/routes/admin/message-templates';
import { TemplateTable } from './partials/template-table';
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
            <Head title="Message Templates" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="flex items-center gap-2 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                        <Mail className="text-brand-500 h-5 w-5" />
                        Message Templates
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
                <Tabs
                    value={channelFilter || 'all'}
                    onValueChange={(val) => {
                        const next = val === 'all' ? '' : val;
                        setChannelFilter(next);
                        applyFilters(search, next);
                    }}
                >
                    <TabsList>
                        <TabsTrigger value="all">All</TabsTrigger>
                        {channels.map((ch) => (
                            <TabsTrigger key={ch} value={ch}>
                                {CHANNEL_LABELS[ch] ?? ch}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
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

            <TemplateTable templates={templates} onEdit={openEdit} />
        </div>
    );
}
