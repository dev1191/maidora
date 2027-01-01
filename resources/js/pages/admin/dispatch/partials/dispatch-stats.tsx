import { useTranslation } from 'react-i18next';

type Props = {
    stats: {
        searching: number;
        failed: number;
        in_flight: number;
        online_workers: number;
    };
    activeStatus: string;
    onSelectStatus: (status: string) => void;
    onSelectWorkers: () => void;
};

const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

export function DispatchStats({
    stats,
    activeStatus,
    onSelectStatus,
    onSelectWorkers,
}: Props) {
    const { t } = useTranslation('admin');
    const figures = [
        {
            label: t('dispatch.stats.searching'),
            value: stats.searching,
            status: 'searching',
        },
        {
            label: t('dispatch.stats.failed_dispatch'),
            value: stats.failed,
            status: 'failed',
        },
        {
            label: t('dispatch.stats.in_flight'),
            value: stats.in_flight,
            status: null,
        },
        {
            label: t('dispatch.stats.online_workers'),
            value: stats.online_workers,
            status: 'workers',
        },
    ] as const;

    return (
        <div className="flex basis-full flex-wrap items-center gap-x-6 gap-y-2">
            {figures.map((figure) => {
                const content = (
                    <>
                        <span className="text-sm text-muted-foreground">
                            {figure.label}
                        </span>
                        <span className="text-base font-semibold tabular-nums">
                            {figure.value}
                        </span>
                    </>
                );

                if (figure.status === 'workers') {
                    return (
                        <button
                            key={figure.label}
                            type="button"
                            className={`inline-flex items-baseline gap-2 rounded px-1 py-0.5 ${focusRing} hover:bg-muted/50`}
                            onClick={onSelectWorkers}
                        >
                            {content}
                        </button>
                    );
                }

                if (figure.status) {
                    return (
                        <button
                            key={figure.label}
                            type="button"
                            aria-pressed={activeStatus === figure.status}
                            className={`inline-flex items-baseline gap-2 rounded px-1 py-0.5 ${focusRing} hover:bg-muted/50 aria-pressed:bg-muted`}
                            onClick={() =>
                                onSelectStatus(
                                    activeStatus === figure.status
                                        ? ''
                                        : figure.status,
                                )
                            }
                        >
                            {content}
                        </button>
                    );
                }

                return (
                    <div
                        key={figure.label}
                        className="inline-flex items-baseline gap-2"
                    >
                        {content}
                    </div>
                );
            })}
        </div>
    );
}
