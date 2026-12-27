import { useId } from 'react';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export type AppTimePickerProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    min?: string;
    max?: string;
    containerClassName?: string;
    className?: string;
};

export function AppTimePicker({
    id,
    name,
    label,
    value,
    onChange,
    error,
    disabled = false,
    required = false,
    min,
    max,
    containerClassName,
    className,
}: AppTimePickerProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label && (
                <Label htmlFor={inputId}>
                    {label}
                    {required && (
                        <span className="ml-0.5 text-destructive">*</span>
                    )}
                </Label>
            )}
            <Input
                id={inputId}
                name={name}
                type="time"
                value={value}
                min={min}
                max={max}
                disabled={disabled}
                required={required}
                aria-invalid={error ? true : undefined}
                onChange={(e) => onChange(e.target.value)}
                className={cn(
                    'h-10 rounded-[10px] px-3 font-mono text-sm tabular-nums',
                    className,
                )}
            />
            <InputError message={error} />
        </div>
    );
}
