import type * as React from 'react';
import { useId } from 'react';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export type AppInputProps = React.ComponentProps<typeof Input> & {
    label?: React.ReactNode;
    error?: string;
    helperText?: string;
    containerClassName?: string;
    labelClassName?: string;
};

export function AppInput({
    id,
    label,
    error,
    helperText,
    containerClassName,
    labelClassName,
    className,
    ...props
}: AppInputProps) {
    const generatedId = useId();
    const inputId = id ?? props.name ?? generatedId;

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label !== undefined && label !== null && (
                <Label htmlFor={inputId} className={labelClassName}>
                    {label}
                </Label>
            )}
            <Input
                id={inputId}
                className={cn('h-10 rounded-[10px]', className)}
                aria-invalid={error ? true : props['aria-invalid']}
                {...props}
            />
            {helperText && !error && (
                <p className="text-xs text-muted-foreground">{helperText}</p>
            )}
            <InputError message={error} />
        </div>
    );
}
