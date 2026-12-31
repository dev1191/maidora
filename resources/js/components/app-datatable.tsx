import {
    type ColumnDef,
    type ColumnFiltersState,
    type ColumnVisibilityState,
    createFilteredRowModel,
    createPaginatedRowModel,
    createSortedRowModel,
    filterFn_arrIncludes,
    filterFn_arrIncludesAll,
    filterFn_arrIncludesSome,
    filterFn_equals,
    filterFn_equalsString,
    filterFn_equalsStringSensitive,
    filterFn_includesString,
    filterFn_includesStringSensitive,
    filterFn_inNumberRange,
    filterFn_weakEquals,
    type PaginationState,
    type RowData,
    type RowSelectionState,
    sortFn_alphanumeric,
    sortFn_alphanumericCaseSensitive,
    sortFn_basic,
    sortFn_datetime,
    sortFn_text,
    sortFn_textCaseSensitive,
    type SortingState,
    stockFeatures,
    tableFeatures,
    useTable,
} from '@tanstack/react-table';
import { Search } from 'lucide-react';
import type * as React from 'react';
import { useState } from 'react';
import { DataTableColumnHeader } from '@/components/tables/data-table-column-header';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { DataTableViewOptions } from '@/components/tables/data-table-view-options';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

export const dataTableFeatures = tableFeatures({
    ...stockFeatures,
    sortedRowModel: createSortedRowModel(),
    filteredRowModel: createFilteredRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    sortFns: {
        alphanumeric: sortFn_alphanumeric,
        alphanumericCaseSensitive: sortFn_alphanumericCaseSensitive,
        basic: sortFn_basic,
        datetime: sortFn_datetime,
        text: sortFn_text,
        textCaseSensitive: sortFn_textCaseSensitive,
    },
    filterFns: {
        includesString: filterFn_includesString,
        includesStringSensitive: filterFn_includesStringSensitive,
        equalsString: filterFn_equalsString,
        equalsStringSensitive: filterFn_equalsStringSensitive,
        arrIncludes: filterFn_arrIncludes,
        arrIncludesAll: filterFn_arrIncludesAll,
        arrIncludesSome: filterFn_arrIncludesSome,
        equals: filterFn_equals,
        weakEquals: filterFn_weakEquals,
        inNumberRange: filterFn_inNumberRange,
    },
});

export type AppDataTableFeatures = typeof dataTableFeatures;

export type AppDataTableColumnDef<
    TData extends RowData,
    TValue = unknown,
> = ColumnDef<AppDataTableFeatures, TData, TValue>;

export type AppDataTableProps<TData extends RowData> = {
    columns: ColumnDef<AppDataTableFeatures, TData, unknown>[];
    data: TData[];
    paginated?: PaginatedResponse<TData>;
    searchKey?: string;
    searchPlaceholder?: string;
    toolbar?: React.ReactNode;
    showColumnToggle?: boolean;
    enableSorting?: boolean;
    enablePagination?: boolean;
    pageSize?: number;
    emptyMessage?: React.ReactNode;
    loading?: boolean;
    className?: string;
};

export function AppDataTable<TData extends RowData>({
    columns,
    data,
    paginated,
    searchKey,
    searchPlaceholder = 'Search...',
    toolbar,
    showColumnToggle = false,
    enableSorting = true,
    enablePagination = true,
    pageSize = 10,
    emptyMessage = 'No results.',
    loading = false,
    className,
}: AppDataTableProps<TData>) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] =
        useState<ColumnVisibilityState>({});
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize,
    });

    const useClientPagination = !paginated && enablePagination;

    const table = useTable<typeof dataTableFeatures, TData>({
        features: dataTableFeatures,
        data,
        columns,
        enableSorting,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            ...(useClientPagination ? { pagination } : {}),
        },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        ...(useClientPagination ? { onPaginationChange: setPagination } : {}),
    });

    const searchColumn = searchKey ? table.getColumn(searchKey) : undefined;
    const hasToolbar = Boolean(searchColumn || toolbar || showColumnToggle);

    return (
        <div className={cn('space-y-4', className)}>
            {hasToolbar && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-3">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
                        {searchColumn && (
                            <div className="relative w-full min-w-[300px] sm:max-w-xs">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={
                                        (searchColumn.getFilterValue() as string) ??
                                        ''
                                    }
                                    onChange={(e) =>
                                        searchColumn.setFilterValue(
                                            e.target.value,
                                        )
                                    }
                                    placeholder={searchPlaceholder}
                                    className="h-10 rounded-[10px] bg-background pl-9"
                                />
                            </div>
                        )}
                        {toolbar}
                    </div>
                    {showColumnToggle && (
                        <div className="shrink-0">
                            <DataTableViewOptions table={table} />
                        </div>
                    )}
                </div>
            )}

            <div className="overflow-hidden rounded-lg border border-border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder ? null : (
                                            <table.FlexRender header={header} />
                                        )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            Array.from({ length: 6 }).map((_, i) => (
                                <TableRow key={`skeleton-${i}`}>
                                    {columns.map((col) => (
                                        <TableCell key={col.id}>
                                            <Skeleton
                                                className="h-8 w-3/4"
                                                style={{
                                                    animationDelay: `${i * 100}ms`,
                                                }}
                                            />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={
                                        row.getIsSelected() && 'selected'
                                    }
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            <table.FlexRender cell={cell} />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center text-muted-foreground"
                                >
                                    {emptyMessage}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {paginated && <DataTablePagination paginated={paginated} />}

            {useClientPagination && data.length > pageSize && (
                <div className="flex items-center justify-between gap-2 text-sm">
                    <p className="text-muted-foreground">
                        Page {pagination.pageIndex + 1} of{' '}
                        {table.getPageCount()}
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Previous
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

export { DataTableColumnHeader, DataTableViewOptions };
