import type * as React from 'react';
import { useId } from 'react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export type AppSelectOption = {
    label: React.ReactNode;
    value: string;
    disabled?: boolean;
};

export type AppSelectProps = React.ComponentProps<typeof Select> & {
    id?: string;
    label?: React.ReactNode;
    error?: string;
    placeholder?: string;
    options?: AppSelectOption[];
    containerClassName?: string;
    labelClassName?: string;
    className?: string;
    contentClassName?: string;
};

export function AppSelect({
    id,
    label,
    error,
    placeholder,
    options,
    containerClassName,
    labelClassName,
    className,
    contentClassName,
    children,
    ...props
}: AppSelectProps) {
    const generatedId = useId();
    const selectId = id ?? props.name ?? generatedId;

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label !== undefined && label !== null && (
                <Label htmlFor={selectId} className={labelClassName}>
                    {label}
                </Label>
            )}
            <Select {...props}>
                <SelectTrigger
                    id={selectId}
                    aria-invalid={error ? true : undefined}
                    className={cn(
                        'h-10 w-full rounded-[10px] hover:border-primary/40 focus-visible:border-primary focus-visible:ring-primary/25 active:scale-[0.995] disabled:opacity-50 data-[size=default]:h-10 data-[state=open]:border-primary',
                        className,
                    )}
                >
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent
                    className={cn('rounded-[10px]', contentClassName)}
                >
                    {options?.map((option) => (
                        <SelectItem
                            key={option.value}
                            value={option.value}
                            disabled={option.disabled}
                        >
                            {option.label}
                        </SelectItem>
                    ))}
                    {children}
                </SelectContent>
            </Select>
            <InputError message={error} />
        </div>
    );
}
