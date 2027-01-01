import { Head, useForm } from '@inertiajs/react';
import { CheckCheck, Save, ShieldCheck, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { dashboard } from '@/routes/admin';
import { index, update } from '@/routes/admin/roles';

type RoleItem = {
    id: number;
    name: string;
    permissions: string[];
    users_count: number;
};

type PermissionGroup = {
    group: string;
    label: string;
    permissions: string[];
};

function formatGroupLabel(group: string): string {
    return group
        .split(/[-_]/)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

function groupPermissions(allPermissions: string[]): PermissionGroup[] {
    const grouped = new Map<string, string[]>();

    for (const permission of allPermissions) {
        const [prefix] = permission.split('.');
        const groupKey = prefix || 'general';
        const existing = grouped.get(groupKey) ?? [];
        existing.push(permission);
        grouped.set(groupKey, existing);
    }

    return Array.from(grouped.entries()).map(([group, permissions]) => ({
        group,
        label: formatGroupLabel(group),
        permissions,
    }));
}

export default function RolesIndex({
    roles,
    allPermissions,
}: {
    roles: RoleItem[];
    allPermissions: string[];
}) {
    const { t } = useTranslation('admin');
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(
        roles[0]?.id ?? null,
    );

    const activeRole =
        roles.find((role) => role.id === selectedRoleId) ?? roles[0] ?? null;

    const permissionGroups = useMemo(
        () => groupPermissions(allPermissions),
        [allPermissions],
    );

    return (
        <>
            <Head title={t('roles.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {t('roles.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('roles.subtitle')}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 tabular-nums">
                        <Badge variant="secondary">
                            {t('roles.total_roles', { count: roles.length })}
                        </Badge>
                        <Badge variant="outline">
                            {t('roles.total_permissions', {
                                count: allPermissions.length,
                            })}
                        </Badge>
                    </div>
                </div>

                {!activeRole ? (
                    <Card>
                        <CardContent className="py-12 text-center text-sm text-muted-foreground">
                            {t('roles.no_roles')}
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid items-start gap-6 lg:grid-cols-12">
                        <Card className="lg:col-span-4">
                            <CardHeader className="border-b border-border pb-4">
                                <CardTitle>{t('roles.staff_roles')}</CardTitle>
                                <CardDescription>
                                    {t('roles.select_role_desc')}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="divide-y divide-border pt-2">
                                {roles.map((role) => {
                                    const isSelected =
                                        role.id === activeRole.id;

                                    return (
                                        <button
                                            key={role.id}
                                            type="button"
                                            onClick={() =>
                                                setSelectedRoleId(role.id)
                                            }
                                            aria-current={
                                                isSelected ? 'page' : undefined
                                            }
                                            className={`flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition-[color,background-color,transform] focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
                                                isSelected
                                                    ? 'rounded-[10px] bg-secondary px-3 text-foreground'
                                                    : 'hover:bg-secondary/50 hover:px-3'
                                            }`}
                                        >
                                            <div className="min-w-0 space-y-0.5">
                                                <div className="flex items-center gap-2">
                                                    <ShieldCheck
                                                        className={`size-4 shrink-0 ${
                                                            isSelected
                                                                ? 'text-primary'
                                                                : 'text-muted-foreground'
                                                        }`}
                                                    />
                                                    <span className="truncate font-medium">
                                                        {role.name}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-muted-foreground tabular-nums">
                                                    {t(
                                                        'roles.permissions_enabled',
                                                        {
                                                            enabled:
                                                                role.permissions
                                                                    .length,
                                                            total: allPermissions.length,
                                                        },
                                                    )}
                                                </p>
                                            </div>
                                            <Badge
                                                variant="outline"
                                                className="shrink-0 tabular-nums"
                                            >
                                                {t('roles.staff_count', {
                                                    count: role.users_count,
                                                })}
                                            </Badge>
                                        </button>
                                    );
                                })}
                            </CardContent>
                        </Card>

                        <div className="lg:col-span-8">
                            <RolePermissionEditor
                                key={activeRole.id}
                                role={activeRole}
                                allPermissions={allPermissions}
                                permissionGroups={permissionGroups}
                            />
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

function RolePermissionEditor({
    role,
    allPermissions,
    permissionGroups,
}: {
    role: RoleItem;
    allPermissions: string[];
    permissionGroups: PermissionGroup[];
}) {
    const { t } = useTranslation('admin');
    const { data, setData, put, processing, recentlySuccessful } = useForm({
        permissions: role.permissions,
    });

    function togglePermission(permission: string, checked: boolean) {
        if (checked) {
            setData(
                'permissions',
                Array.from(new Set([...data.permissions, permission])),
            );
        } else {
            setData(
                'permissions',
                data.permissions.filter((p) => p !== permission),
            );
        }
    }

    function toggleGroup(groupPermissionsList: string[], enableAll: boolean) {
        if (enableAll) {
            setData(
                'permissions',
                Array.from(
                    new Set([...data.permissions, ...groupPermissionsList]),
                ),
            );
        } else {
            const toRemove = new Set(groupPermissionsList);
            setData(
                'permissions',
                data.permissions.filter((p) => !toRemove.has(p)),
            );
        }
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        put(update.url(role.id), { preserveScroll: true });
    }

    return (
        <Card>
            <CardHeader className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                        <span>{role.name}</span>
                        <Badge variant="outline" className="tabular-nums">
                            {t('roles.staff_count', {
                                count: role.users_count,
                            })}
                        </Badge>
                    </CardTitle>
                    <CardDescription className="tabular-nums">
                        {t('roles.permissions_enabled', {
                            enabled: data.permissions.length,
                            total: allPermissions.length,
                        })}
                    </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        icon={<CheckCheck />}
                        onClick={() => setData('permissions', allPermissions)}
                        disabled={
                            data.permissions.length === allPermissions.length
                        }
                        className="h-8"
                    >
                        {t('roles.enable_all')}
                    </AppButton>
                    <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        icon={<X />}
                        onClick={() => setData('permissions', [])}
                        disabled={data.permissions.length === 0}
                        className="h-8"
                    >
                        {t('roles.clear')}
                    </AppButton>
                </div>
            </CardHeader>
            <CardContent className="pt-5">
                <form onSubmit={submit} className="space-y-6">
                    <div className="space-y-5">
                        {permissionGroups.map((group) => {
                            const enabledInGroup = group.permissions.filter(
                                (p) => data.permissions.includes(p),
                            ).length;
                            const allGroupEnabled =
                                enabledInGroup === group.permissions.length;

                            return (
                                <section
                                    key={group.group}
                                    className="space-y-3 border-b border-border pb-5 last:border-b-0 last:pb-0"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-sm font-semibold text-foreground">
                                                {group.label}
                                            </h2>
                                            <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                                {enabledInGroup}/
                                                {group.permissions.length}
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleGroup(
                                                    group.permissions,
                                                    !allGroupEnabled,
                                                )
                                            }
                                            className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]"
                                        >
                                            {allGroupEnabled
                                                ? t('roles.deselect_group')
                                                : t('roles.select_group')}
                                        </button>
                                    </div>

                                    <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                                        {group.permissions.map((perm) => {
                                            const checked =
                                                data.permissions.includes(perm);

                                            return (
                                                <label
                                                    key={perm}
                                                    className={`flex cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 py-2.5 text-xs font-medium transition-colors ${
                                                        checked
                                                            ? 'border-primary/40 bg-secondary/70 text-foreground'
                                                            : 'border-border bg-background text-muted-foreground hover:bg-secondary/40 hover:text-foreground'
                                                    }`}
                                                >
                                                    <Checkbox
                                                        checked={checked}
                                                        onCheckedChange={(v) =>
                                                            togglePermission(
                                                                perm,
                                                                v === true,
                                                            )
                                                        }
                                                    />
                                                    <span className="truncate font-mono">
                                                        {perm}
                                                    </span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </section>
                            );
                        })}
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                        {recentlySuccessful && (
                            <span className="text-xs font-medium text-muted-foreground">
                                {t('roles.saved')}
                            </span>
                        )}
                        <AppButton
                            type="submit"
                            loading={processing}
                            icon={<Save />}
                        >
                            {t('roles.save_role', { name: role.name })}
                        </AppButton>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

RolesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: i18n.t('roles.title'), href: index() },
    ],
};
