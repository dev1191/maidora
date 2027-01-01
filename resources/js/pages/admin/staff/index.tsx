import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import InputError from '@/components/input-error';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PhoneInput } from '@/components/ui/phone-input';
import { dashboard } from '@/routes/admin';
import { index, store, update } from '@/routes/admin/staff';

type StaffRow = {
    id: number;
    name: string | null;
    email: string | null;
    phone: string | null;
    status: string;
    roles: string[];
    created_at: string | null;
};

type Props = {
    staff: PaginatedResponse<StaffRow>;
    roles: string[];
    filters: {
        search: string;
        role: string;
        status: string;
    };
};

export default function StaffIndex({ staff, roles, filters }: Props) {
    const { t } = useTranslation('admin');
    const [search, setSearch] = useState(filters.search);
    const [roleFilter, setRoleFilter] = useState(filters.role);
    const [editing, setEditing] = useState<StaffRow | null>(null);

    const createForm = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        role: roles[0] ?? 'operations_manager',
    });

    const editForm = useForm({
        name: '',
        role: roles[0] ?? 'operations_manager',
        status: 'active',
    });

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            index().url,
            { search, role: roleFilter },
            { preserveState: true, replace: true },
        );
    }

    function submitCreate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        createForm.post(store().url, {
            preserveScroll: true,
            onSuccess: () => createForm.reset(),
        });
    }

    function openEdit(member: StaffRow) {
        setEditing(member);
        editForm.setData({
            name: member.name ?? '',
            role: member.roles[0] ?? roles[0] ?? 'operations_manager',
            status: member.status,
        });
    }

    function submitEdit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!editing) {
            return;
        }
        editForm.patch(update.url(editing.id), {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        });
    }

    return (
        <>
            <Head title={t('staff.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {t('staff.title')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('staff.subtitle')}
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('staff.form.title')}</CardTitle>
                            <CardDescription>
                                {t('staff.form.subtitle')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submitCreate} className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="staff-name">
                                        {t('staff.form.label_full_name')}
                                    </Label>
                                    <Input
                                        id="staff-name"
                                        value={createForm.data.name}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <InputError
                                        message={createForm.errors.name}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="staff-email">
                                        {t('staff.form.label_email')}
                                    </Label>
                                    <Input
                                        id="staff-email"
                                        type="email"
                                        value={createForm.data.email}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'email',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <InputError
                                        message={createForm.errors.email}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="staff-phone">
                                        {t('staff.form.label_phone')}
                                    </Label>
                                    <PhoneInput
                                        id="staff-phone"
                                        value={createForm.data.phone}
                                        onChange={(val) =>
                                            createForm.setData('phone', val)
                                        }
                                    />
                                    <InputError
                                        message={createForm.errors.phone}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="staff-password">
                                        {t('staff.form.label_password')}
                                    </Label>
                                    <Input
                                        id="staff-password"
                                        type="password"
                                        value={createForm.data.password}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'password',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <InputError
                                        message={createForm.errors.password}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="staff-role">
                                        {t('staff.form.label_role')}
                                    </Label>
                                    <select
                                        id="staff-role"
                                        value={createForm.data.role}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'role',
                                                e.target.value,
                                            )
                                        }
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        {roles.map((role) => (
                                            <option key={role} value={role}>
                                                {role}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError
                                        message={createForm.errors.role}
                                    />
                                </div>
                                <AppButton
                                    type="submit"
                                    loading={createForm.processing}
                                    className="w-full"
                                >
                                    {t('staff.form.btn_create')}
                                </AppButton>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>{t('staff.directory.title')}</CardTitle>
                            <form
                                onSubmit={applyFilters}
                                className="mt-2 flex flex-wrap gap-2"
                            >
                                <Input
                                    placeholder={t(
                                        'staff.directory.search_placeholder',
                                    )}
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="max-w-xs"
                                />
                                <select
                                    value={roleFilter}
                                    onChange={(e) =>
                                        setRoleFilter(e.target.value)
                                    }
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                >
                                    <option value="">
                                        {t('staff.directory.placeholder_role')}
                                    </option>
                                    {roles.map((role) => (
                                        <option key={role} value={role}>
                                            {role}
                                        </option>
                                    ))}
                                </select>
                                <Button
                                    type="submit"
                                    variant="secondary"
                                    size="sm"
                                >
                                    {t('staff.directory.btn_filter')}
                                </Button>
                            </form>
                        </CardHeader>
                        <CardContent>
                            {editing && (
                                <form
                                    onSubmit={submitEdit}
                                    className="mb-4 space-y-3 rounded-lg border bg-muted/40 p-4"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold">
                                            {t('staff.edit.label_editing', {
                                                email: editing.email,
                                            })}
                                        </span>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => setEditing(null)}
                                        >
                                            {t('staff.edit.btn_cancel')}
                                        </Button>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-3">
                                        <Input
                                            value={editForm.data.name}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                        <select
                                            value={editForm.data.role}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'role',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                        >
                                            {roles.map((role) => (
                                                <option key={role} value={role}>
                                                    {role}
                                                </option>
                                            ))}
                                        </select>
                                        <select
                                            value={editForm.data.status}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'status',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                        >
                                            <option value="active">
                                                {t('staff.edit.option_active')}
                                            </option>
                                            <option value="blocked">
                                                {t('staff.edit.option_blocked')}
                                            </option>
                                        </select>
                                    </div>
                                    <InputError
                                        message={
                                            editForm.errors.role ||
                                            editForm.errors.status
                                        }
                                    />
                                    <AppButton
                                        type="submit"
                                        size="sm"
                                        loading={editForm.processing}
                                    >
                                        {t('staff.edit.btn_save')}
                                    </AppButton>
                                </form>
                            )}

                            <div className="divide-y">
                                {staff.data.map((member) => (
                                    <div
                                        key={member.id}
                                        className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {member.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {member.email}
                                                {member.phone
                                                    ? ` · ${member.phone}`
                                                    : ''}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {member.roles.map((r) => (
                                                <Badge
                                                    key={r}
                                                    variant="secondary"
                                                >
                                                    {r}
                                                </Badge>
                                            ))}
                                            <StatusBadge
                                                status={member.status}
                                            />
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() => openEdit(member)}
                                            >
                                                {t('staff.directory.btn_edit')}
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <DataTablePagination paginated={staff} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

StaffIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Staff', href: index() },
    ],
};
