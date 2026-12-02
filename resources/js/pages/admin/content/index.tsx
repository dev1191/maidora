import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/content';
import { type CmsPageItem, CmsPagesPartial } from './partials/cms-page';
import { type FaqItem, FaqManagerPartial } from './partials/faq';
import { type SubmissionItem, SubmissionsPartial } from './partials/submission';

type ContentTab = 'faqs' | 'pages' | 'submissions';

type Props = {
    pages: CmsPageItem[];
    faqs: FaqItem[];
    submissions: SubmissionItem[];
};

function getInitialTab(): ContentTab {
    if (typeof window === 'undefined') {
        return 'faqs';
    }
    const param = new URLSearchParams(window.location.search).get('tab');
    if (param === 'faqs' || param === 'pages' || param === 'submissions') {
        return param;
    }
    return 'faqs';
}

export default function AdminContent({ pages, faqs, submissions }: Props) {
    const [tab, setTab] = useState<ContentTab>(getInitialTab);

    function handleTabChange(nextTab: ContentTab) {
        setTab(nextTab);
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.searchParams.set('tab', nextTab);
            window.history.replaceState({}, '', url);
        }
    }

    const tabs: Array<{ key: ContentTab; label: string; count: number }> = [
        { key: 'faqs', label: 'FAQs', count: faqs.length },
        { key: 'pages', label: 'Legal Pages', count: pages.length },
        { key: 'submissions', label: 'Inquiries', count: submissions.length },
    ];

    return (
        <>
            <Head title="Content & FAQs" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Public Website Content
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage FAQs, legal pages, and customer contact
                            inquiries.
                        </p>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Content sections"
                        className="flex flex-wrap gap-2"
                    >
                        {tabs.map((item) => (
                            <AppButton
                                key={item.key}
                                type="button"
                                role="tab"
                                aria-selected={tab === item.key}
                                size="sm"
                                variant={
                                    tab === item.key ? 'default' : 'outline'
                                }
                                onClick={() => handleTabChange(item.key)}
                                className="h-9 tabular-nums"
                            >
                                <span>{item.label}</span>
                                <span
                                    className={
                                        tab === item.key
                                            ? 'opacity-80'
                                            : 'text-muted-foreground'
                                    }
                                >
                                    ({item.count})
                                </span>
                            </AppButton>
                        ))}
                    </div>
                </div>

                {tab === 'faqs' && <FaqManagerPartial faqs={faqs} />}
                {tab === 'pages' && <CmsPagesPartial pages={pages} />}
                {tab === 'submissions' && (
                    <SubmissionsPartial submissions={submissions} />
                )}
            </div>
        </>
    );
}

AdminContent.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Content & FAQs',
            href: index(),
        },
    ],
};
