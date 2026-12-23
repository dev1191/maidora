import { usePage } from '@inertiajs/react';
import { useEchoNotification } from '@laravel/echo-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { DemoModeBanner } from '@/components/admin/demo-mode-banner';
import { AppearanceSync } from '@/components/appearance-sync';
import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import type { BreadcrumbItem } from '@/types';

export default function AdminLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    const { auth, flash } = usePage<{
        auth?: { user?: { id: number } | null };
        flash?: { success?: string | null; error?: string | null };
    }>().props;

    useEchoNotification<{ message?: string; title?: string }>(
        auth?.user?.id ? `App.Models.User.${auth.user.id}` : '',
        (notification) => {
            const text = notification.message ?? notification.title;
            if (text) {
                toast.info(text);
            }
        },
    );

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }

        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash?.success, flash?.error]);

    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs}>
            <AppearanceSync />
            <DemoModeBanner />
            {children}
        </AppLayoutTemplate>
    );
}
