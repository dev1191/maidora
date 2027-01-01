import {
    AppDataTable,
    type AppDataTableColumnDef,
} from '@/components/app-datatable';
import { NotificationTemplateItem } from './template-form';
import { useMemo } from 'react';

type Row = NotificationTemplateItem;
type Props = {
    templates: Row[];
    loading?: boolean;
};

export function TemplateTable({ templates, loading = false }: Props) {
    const columns: AppDataTableColumnDef<Row>[] = useMemo(
        () => [
            {
                accessorKey: 'key',
                header: 'Key',
                cell: (info) => info.getValue(),
            },
            {
                accessorKey: 'name',
                header: 'Name',
                cell: (info) => info.getValue(),
            },
            {
                accessorKey: 'channel',
                header: 'Channel',
                cell: (info) => info.getValue() as any,
            },
            {
                accessorKey: 'is_active',
                header: 'Active',
                cell: (info) => (info.getValue() ? 'Yes' : 'No'),
            },
        ],
        [],
    );

    return (
        <AppDataTable<Row>
            columns={columns}
            data={templates}
            loading={loading}
        />
    );
}
