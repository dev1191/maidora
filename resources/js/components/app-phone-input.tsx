import type * as React from 'react';
import { useId } from 'react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { PhoneInput } from '@/components/ui/phone-input';
import { cn } from '@/lib/utils';

export type AppPhoneInputProps = React.ComponentProps<typeof PhoneInput> & {
    label?: React.ReactNode;
    error?: string;
    containerClassName?: string;
    labelClassName?: string;
};

export function AppPhoneInput({
    id,
    label,
    error,
    containerClassName,
    labelClassName,
    className,
    ...props
}: AppPhoneInputProps) {
    const generatedId = useId();
    const inputId = id ?? props.name ?? generatedId;

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label !== undefined && label !== null && (
                <Label htmlFor={inputId} className={labelClassName}>
                    {label}
                </Label>
            )}
            <PhoneInput
                id={inputId}
                className={cn('h-10 rounded-[10px]', className)}
                {...props}
            />
            <InputError message={error} />
        </div>
    );
}
