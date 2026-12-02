import type * as React from 'react';
import { useId, useMemo, useState } from 'react';
import InputError from '@/components/input-error';
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export type AppComboboxOption = {
    label: string;
    value: string;
    description?: string;
    keywords?: string;
    disabled?: boolean;
};

export type AppComboboxProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    error?: string;
    placeholder?: string;
    emptyText?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    options: AppComboboxOption[];
    showClear?: boolean;
    disabled?: boolean;
    required?: boolean;
    containerClassName?: string;
    labelClassName?: string;
    className?: string;
};

export function AppCombobox({
    id,
    name,
    label,
    error,
    placeholder = 'Search...',
    emptyText = 'No matching options found.',
    value = '',
    onValueChange,
    options,
    showClear = false,
    disabled = false,
    required = false,
    containerClassName,
    labelClassName,
    className,
}: AppComboboxProps) {
    const generatedId = useId();
    const inputId = id ?? name ?? generatedId;
    const [search, setSearch] = useState('');
    const [open, setOpen] = useState(false);

    const selectedOption = useMemo(
        () => options.find((option) => option.value === value),
        [options, value],
    );

    const filteredOptions = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) {
            return options;
        }

        return options.filter((option) => {
            const haystack = [
                option.label,
                option.value,
                option.description ?? '',
                option.keywords ?? '',
            ]
                .join(' ')
                .toLowerCase();

            return haystack.includes(term);
        });
    }, [options, search]);

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label !== undefined && label !== null && (
                <Label htmlFor={inputId} className={labelClassName}>
                    {label}
                </Label>
            )}

            <Combobox
                value={value}
                displayValue={selectedOption?.label ?? value}
                open={open}
                onOpenChange={(nextOpen) => {
                    setOpen(nextOpen);
                    if (!nextOpen) {
                        setSearch('');
                    }
                }}
                onValueChange={(nextValue) => {
                    onValueChange?.(nextValue);
                    setSearch('');
                }}
                disabled={disabled}
            >
                <ComboboxInput
                    id={inputId}
                    name={name}
                    placeholder={placeholder}
                    required={required}
                    showClear={showClear}
                    aria-invalid={error ? true : undefined}
                    className={cn(
                        'h-10 rounded-[10px] hover:border-primary/40 has-[[data-slot=input-group-control]:focus-visible]:border-primary has-[[data-slot=input-group-control]:focus-visible]:ring-primary/25',
                        className,
                    )}
                    onFocus={() => setSearch('')}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <ComboboxContent>
                    <ComboboxList>
                        {filteredOptions.length === 0 ? (
                            <ComboboxEmpty>{emptyText}</ComboboxEmpty>
                        ) : (
                            filteredOptions.map((option) => (
                                <ComboboxItem
                                    key={option.value}
                                    value={option.value}
                                    label={option.label}
                                    disabled={option.disabled}
                                >
                                    <span className="flex items-center justify-between gap-2">
                                        <span className="truncate">
                                            {option.label}
                                        </span>
                                        {option.description && (
                                            <span className="shrink-0 text-xs text-muted-foreground">
                                                {option.description}
                                            </span>
                                        )}
                                    </span>
                                </ComboboxItem>
                            ))
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>

            <InputError message={error} />
        </div>
    );
}
