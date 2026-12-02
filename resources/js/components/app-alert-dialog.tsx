import type * as React from 'react';
import { AppButton } from '@/components/app-button';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import type { Button } from '@/components/ui/button';

export type AppAlertDialogProps = {
    trigger?: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title: React.ReactNode;
    description?: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    confirmVariant?: React.ComponentProps<typeof Button>['variant'];
    loading?: boolean;
    onConfirm: () => void;
    children?: React.ReactNode;
};

export function AppAlertDialog({
    trigger,
    open,
    onOpenChange,
    title,
    description,
    confirmText = 'Delete',
    cancelText = 'Cancel',
    confirmVariant = 'destructive',
    loading = false,
    onConfirm,
    children,
}: AppAlertDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            {trigger && (
                <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
            )}
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    {description !== undefined && description !== null && (
                        <AlertDialogDescription>
                            {description}
                        </AlertDialogDescription>
                    )}
                </AlertDialogHeader>
                {children}
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>
                        {cancelText}
                    </AlertDialogCancel>
                    <AlertDialogAction asChild>
                        <AppButton
                            type="button"
                            variant={confirmVariant}
                            loading={loading}
                            onClick={onConfirm}
                        >
                            {confirmText}
                        </AppButton>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
