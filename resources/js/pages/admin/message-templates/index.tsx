import { Head, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { index as templatesIndex } from '@/routes/admin/message-templates';
import {
    CHANNEL_LABELS,
    type NotificationTemplateItem,
    TemplateForm,
} from './partials/template-form';
import { TemplateTable } from './partials/template-table';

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
    const [tableLoading, setTableLoading] = useState(false);

    const activeCount = templates.filter((t) => t.is_active).length;
    const inactiveCount = templates.length - activeCount;

    const summary = [
        { label: 'Total templates', value: String(templates.length) },
        { label: 'Active', value: String(activeCount) },
        { label: 'Inactive', value: String(inactiveCount) },
        { label: 'Channels', value: String(channels.length) },
    ];

    function applyFilters(nextSearch = search, nextChannel = channelFilter) {
        setTableLoading(true);
        router.get(
            templatesIndex.url({
                query: {
                    search: nextSearch || undefined,
                    channel: nextChannel || undefined,
                },
            }),
            {},
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
    }

    function openCreate() {
        setEditing(null);
        setShowForm(true);
    }

    function closeDrawer() {
        setShowForm(false);
        setEditing(null);
    }

    return (
        <>
            <Head title="Message Templates" />

            <div className="max-w-8xl mx-auto flex w-full flex-col gap-8 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                    <div className="space-y-2">
                        <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                            Message templates
                        </h1>
                        <p className="max-w-2xl text-sm text-muted-foreground">
                            Manage email, push, SMS, and in-app notification
                            templates using <code>{'{{variable}}'}</code>{' '}
                            placeholders.
                        </p>
                    </div>

                    <AppButton
                        type="button"
                        icon={<Plus className="size-4" />}
                        onClick={openCreate}
                    >
                        New template
                    </AppButton>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border border-b border-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                        >
                            <dt className="text-xs text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <AppInput
                        containerClassName="w-full sm:w-72"
                        placeholder="Search by key, name, or subject..."
                        value={search}
                        onChange={(e) => {
                            const val = e.target.value;
                            setSearch(val);
                            applyFilters(val, channelFilter);
                        }}
                    />

                    <Tabs
                        value={channelFilter || 'all'}
                        onValueChange={(val) => {
                            const next = val === 'all' ? '' : val;
                            setChannelFilter(next);
                            applyFilters(search, next);
                        }}
                    >
                        <TabsList className="inline-flex h-auto items-center gap-1 rounded-xl border border-border bg-muted/50 p-1">
                            <TabsTrigger
                                value="all"
                                className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                            >
                                All
                            </TabsTrigger>
                            {channels.map((ch) => (
                                <TabsTrigger
                                    key={ch}
                                    value={ch}
                                    className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                                >
                                    {CHANNEL_LABELS[ch] ?? ch}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                </div>

                <TemplateTable templates={templates} loading={tableLoading} />
            </div>

            <AppDrawer
                open={showForm}
                onOpenChange={(open) => {
                    if (!open) {
                        closeDrawer();
                    }
                }}
                title={editing ? 'Edit template' : 'New template'}
                description="Use {{variable}} placeholders to insert dynamic booking or user data."
                className="sm:max-w-xl"
            >
                <TemplateForm
                    key={editing?.id ?? 'new'}
                    editing={editing}
                    channels={channels}
                    onCancel={closeDrawer}
                    onSuccess={closeDrawer}
                />
            </AppDrawer>
        </>
    );
}
