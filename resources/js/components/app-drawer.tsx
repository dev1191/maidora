import { X } from 'lucide-react';
import type * as React from 'react';
import { Button } from '@/components/ui/button';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/components/ui/drawer';
import { cn } from '@/lib/utils';

export type AppDrawerProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title: React.ReactNode;
    description?: React.ReactNode;
    direction?: 'right' | 'left' | 'top' | 'bottom';
    trigger?: React.ReactNode;
    footer?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    bodyClassName?: string;
};

export function AppDrawer({
    open,
    onOpenChange,
    title,
    description,
    direction = 'right',
    trigger,
    footer,
    children,
    className,
    bodyClassName,
}: AppDrawerProps) {
    return (
        <Drawer open={open} onOpenChange={onOpenChange} direction={direction}>
            {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
            <DrawerContent
                className={cn(
                    direction === 'right' || direction === 'left'
                        ? 'sm:max-w-md'
                        : '',
                    className,
                )}
            >
                <DrawerHeader className="flex flex-row items-start justify-between gap-4 border-b border-border pb-4 text-left">
                    <div className="space-y-1">
                        <DrawerTitle>{title}</DrawerTitle>
                        {description && (
                            <DrawerDescription>{description}</DrawerDescription>
                        )}
                    </div>
                    <DrawerClose asChild>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-8 shrink-0"
                            aria-label="Close drawer"
                        >
                            <X className="size-4" />
                        </Button>
                    </DrawerClose>
                </DrawerHeader>

                <div
                    className={cn('flex-1 overflow-y-auto p-4', bodyClassName)}
                >
                    {children}
                </div>

                {footer && (
                    <DrawerFooter className="border-t border-border pt-4">
                        {footer}
                    </DrawerFooter>
                )}
            </DrawerContent>
        </Drawer>
    );
}
