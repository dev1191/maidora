import { Head, Link, useForm, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { index } from '@/routes/admin/workers';
import { review as reviewService } from '@/routes/admin/workers/services';
import {
    WorkerDocumentsSection,
    type WorkerDocumentRow,
} from './partials/worker-documents-section';
import { WorkerIdentitySection } from './partials/worker-identity-section';
import { WorkerOperationsSection } from './partials/worker-operations-section';
import { WorkerServicesSection } from './partials/worker-services-section';
import { WorkerSummarySidebar } from './partials/worker-summary-sidebar';

type Props = {
    worker: {
        id: number;
        display_name: string;
        phone: string;
        email: string;
        avatar: string | null;
        home_zone_id: string;
        approval_status: string;
        availability_status: string;
        service_ids: number[];
    };
    zones: Array<{ id: number; name: string }>;
    services: Array<{
        id: number;
        name: string;
        eligibility_status: string;
    }>;
    compensationPlans: Array<{ id: number; name: string }>;
    documentTypes: Array<{ id: number; name: string }>;
};

export default function WorkersEdit({
    worker,
    zones,
    services,
    compensationPlans,
    documentTypes,
}: Props) {
    const { t } = useTranslation('admin');
    const form = useForm({
        _method: 'patch',
        display_name: worker.display_name,
        phone: worker.phone,
        email: worker.email,
        password: '',
        avatar: (worker.avatar ?? null) as File | string | null,
        home_zone_id: worker.home_zone_id,
        approval_status: worker.approval_status,
        availability_status: worker.availability_status,
        compensation_plan_id: compensationPlans[0]?.id
            ? String(compensationPlans[0].id)
            : '',
        service_ids: worker.service_ids,
        documents: [] as WorkerDocumentRow[],
    });

    function toggleService(serviceId: number) {
        const current = form.data.service_ids;
        form.setData(
            'service_ids',
            current.includes(serviceId)
                ? current.filter((id) => id !== serviceId)
                : [...current, serviceId],
        );
    }

    function reviewServiceEligibility(serviceId: number, status: string) {
        router.patch(
            reviewService.url({
                worker: worker.id,
                workerService: serviceId,
            }),
            { eligibility_status: status },
            { preserveScroll: true },
        );
    }

    function addDocumentRow() {
        form.setData('documents', [
            ...form.data.documents,
            {
                document_type_id: documentTypes[0]?.id
                    ? String(documentTypes[0].id)
                    : '',
                document_file: null,
            },
        ]);
    }

    function removeDocumentRow(idx: number) {
        form.setData(
            'documents',
            form.data.documents.filter((_, i) => i !== idx),
        );
    }

    function updateDocumentRow(idx: number, patch: Partial<WorkerDocumentRow>) {
        form.setData(
            'documents',
            form.data.documents.map((row, i) =>
                i === idx ? { ...row, ...patch } : row,
            ),
        );
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.post(`/admin/workers/${worker.id}`);
    }

    const selectedZoneName =
        zones.find((z) => String(z.id) === form.data.home_zone_id)?.name ??
        t('workers.edit.unassigned');
    const selectedPlanName =
        compensationPlans.find(
            (p) => String(p.id) === form.data.compensation_plan_id,
        )?.name ?? t('workers.edit.default_plan');

    return (
        <>
            <Head
                title={t('workers.edit.head_title', {
                    name: worker.display_name,
                })}
            />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-8">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b pb-6">
                    <div className="space-y-1">
                        <Link
                            href={index().url}
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="size-4" />
                            <span>{t('workers.edit.link_workers')}</span>
                        </Link>
                        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                            {t('workers.edit.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('workers.edit.subtitle')}
                        </p>
                    </div>
                </header>

                <form
                    onSubmit={submit}
                    className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start"
                >
                    <div className="space-y-8">
                        <WorkerIdentitySection
                            data={form.data}
                            errors={form.errors}
                            onChange={(field, value) =>
                                form.setData(field, value)
                            }
                            onAvatarChange={(file) =>
                                form.setData('avatar', file)
                            }
                        />
                        <WorkerOperationsSection
                            data={form.data}
                            errors={form.errors}
                            zones={zones}
                            compensationPlans={compensationPlans}
                            onChange={(field, value) =>
                                form.setData(field, value)
                            }
                        />
                        <WorkerServicesSection
                            services={services}
                            selectedIds={form.data.service_ids}
                            onToggle={toggleService}
                            onReview={reviewServiceEligibility}
                        />
                        <WorkerDocumentsSection
                            documents={form.data.documents}
                            documentTypes={documentTypes}
                            onAdd={addDocumentRow}
                            onRemove={removeDocumentRow}
                            onUpdate={updateDocumentRow}
                        />
                    </div>

                    <WorkerSummarySidebar
                        mode="edit"
                        displayName={form.data.display_name}
                        phone={form.data.phone}
                        zoneName={selectedZoneName}
                        planName={selectedPlanName}
                        approvalStatus={form.data.approval_status}
                        servicesCount={form.data.service_ids.length}
                        documentsCount={form.data.documents.length}
                        processing={form.processing}
                    />
                </form>
            </div>
        </>
    );
}
