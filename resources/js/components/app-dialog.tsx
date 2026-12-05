import type * as React from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export type AppDialogProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title: React.ReactNode;
    description?: React.ReactNode;
    trigger?: React.ReactNode;
    footer?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    disableOutsideClick?: boolean;
};

export function AppDialog({
    open,
    onOpenChange,
    title,
    description,
    trigger,
    footer,
    children,
    className,
    disableOutsideClick = false,
}: AppDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogContent
                className={cn('sm:max-w-md', className)}
                onInteractOutside={(e) => {
                    if (disableOutsideClick) {
                        e.preventDefault();
                    }
                }}
            >
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    {description && (
                        <DialogDescription>{description}</DialogDescription>
                    )}
                </DialogHeader>

                {children}

                {footer && <DialogFooter>{footer}</DialogFooter>}
            </DialogContent>
        </Dialog>
    );
}
