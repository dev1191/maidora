import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type PaginatedResponse<T> = {
    data: T[];
    links: PaginationLink[];
    from: number | null;
    to: number | null;
    total: number;
};

export function DataTablePagination<T>({
    paginated,
}: {
    paginated: PaginatedResponse<T>;
}) {
    if (paginated.total === 0) {
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-between gap-3 pt-4 text-sm sm:flex-row">
            <p className="text-muted-foreground">
                Showing {paginated.from ?? 0} to {paginated.to ?? 0} of{' '}
                {paginated.total} results
            </p>
            <div className="flex flex-wrap gap-1">
                {(paginated?.links ?? []).map((link, index) => {
                    const cleanLabel = link.label
                        .replace(/&laquo;/g, '«')
                        .replace(/&raquo;/g, '»');

                    if (link.url === null) {
                        return (
                            <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                disabled
                            >
                                {cleanLabel}
                            </Button>
                        );
                    }

                    return (
                        <Button
                            key={index}
                            variant={link.active ? 'default' : 'outline'}
                            size="sm"
                            asChild
                        >
                            <Link href={link.url} preserveScroll>
                                {cleanLabel}
                            </Link>
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}
