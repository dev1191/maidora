import { type ColumnDef } from '@tanstack/react-table';
import { Send, Trash2 } from 'lucide-react';
import { AppDataTable } from '@/components/app-datatable';
import { NotificationTemplateItem } from './template-form';
import { useMemo } from 'react';

type Props = {
    templates: NotificationTemplateItem[];
    onEdit: (item: NotificationTemplateItem) => void;
};

export function TemplateTable({ templates, onEdit }: Props) {
    const columns = useMemo<ColumnDef<NotificationTemplateItem>[]>(() => [
        { 
            accessorKey: 'key', 
            header: 'Key', 
            cell: (info) => info.getValue() 
        },
        { 
            accessorKey: 'name', 
            header: 'Name', 
            cell: (info) => info.getValue() 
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
            render: (info) => info.getValue() ? (
                <Send className="text-green-600" /> 
            ) : (
                <Trash2 className="text-red-600" /> 
            ) 
        }
    ]);

    return (
        <AppDataTable<NotificationTemplateItem> 
            columns={columns} 
            data={templates} 
            onEdit={onEdit}
        />
    );
}