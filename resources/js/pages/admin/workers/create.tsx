import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { index } from '@/routes/admin/workers';
import {
    WorkerDocumentsSection,
    type WorkerDocumentRow,
} from './partials/worker-documents-section';
import { WorkerIdentitySection } from './partials/worker-identity-section';
import { WorkerOperationsSection } from './partials/worker-operations-section';
import { WorkerServicesSection } from './partials/worker-services-section';
import { WorkerSummarySidebar } from './partials/worker-summary-sidebar';

type Props = {
    zones: Array<{ id: number; name: string }>;
    services: Array<{ id: number; name: string }>;
    compensationPlans: Array<{ id: number; name: string }>;
    documentTypes: Array<{ id: number; name: string }>;
};

export default function WorkersCreate({
    zones,
    services,
    compensationPlans,
    documentTypes,
}: Props) {
    const form = useForm({
        display_name: '',
        phone: '',
        email: '',
        password: '',
        avatar: null as File | null,
        home_zone_id: '',
        approval_status: 'approved',
        availability_status: 'offline',
        compensation_plan_id: compensationPlans[0]?.id
            ? String(compensationPlans[0].id)
            : '',
        service_ids: [] as number[],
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
        form.post('/admin/workers');
    }

    const selectedZoneName =
        zones.find((z) => String(z.id) === form.data.home_zone_id)?.name ??
        'Unassigned';
    const selectedPlanName =
        compensationPlans.find(
            (p) => String(p.id) === form.data.compensation_plan_id,
        )?.name ?? 'Default';

    return (
        <>
            <Head title="Create Worker" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-8">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b pb-6">
                    <div className="space-y-1">
                        <Link
                            href={index().url}
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="size-4" />
                            <span>Workers</span>
                        </Link>
                        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                            Onboard a new worker
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Set up account credentials, operational zone,
                            compensation tier, eligible services, and
                            verification documents.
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
                        mode="create"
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
