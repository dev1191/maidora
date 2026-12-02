import { format, isValid, parse, parseISO } from 'date-fns';
import { CalendarIcon, Clock, X } from 'lucide-react';
import type * as React from 'react';
import { useId, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type AppDatePickerProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    error?: string;
    value?: Date | string | null;
    onChange?: (value: string) => void;
    onDateChange?: (date: Date | undefined) => void;
    placeholder?: string;
    displayFormat?: string;
    valueFormat?: string;
    withTime?: boolean;
    clearable?: boolean;
    disabled?: boolean;
    required?: boolean;
    minDate?: Date;
    maxDate?: Date;
    containerClassName?: string;
    labelClassName?: string;
    className?: string;
    contentClassName?: string;
    align?: React.ComponentProps<typeof PopoverContent>['align'];
    calendarProps?: Omit<
        React.ComponentProps<typeof Calendar>,
        'mode' | 'selected' | 'onSelect'
    >;
};

function resolveDate(
    value: Date | string | null | undefined,
): Date | undefined {
    if (!value) {
        return undefined;
    }

    if (value instanceof Date) {
        return isValid(value) ? value : undefined;
    }

    const trimmed = value.trim();
    if (trimmed === '') {
        return undefined;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        const parsed = parse(trimmed, 'yyyy-MM-dd', new Date());
        return isValid(parsed) ? parsed : undefined;
    }

    const iso = parseISO(trimmed);
    return isValid(iso) ? iso : undefined;
}

export function AppDatePicker({
    id,
    name,
    label,
    error,
    value,
    onChange,
    onDateChange,
    placeholder = 'Pick a date',
    displayFormat,
    valueFormat,
    withTime = false,
    clearable = false,
    disabled = false,
    required = false,
    minDate,
    maxDate,
    containerClassName,
    labelClassName,
    className,
    contentClassName,
    align = 'start',
    calendarProps,
}: AppDatePickerProps) {
    const generatedId = useId();
    const pickerId = id ?? name ?? generatedId;
    const [open, setOpen] = useState(false);

    const effectiveDisplayFormat =
        displayFormat ?? (withTime ? 'PP p' : 'PP');
    const effectiveValueFormat =
        valueFormat ?? (withTime ? "yyyy-MM-dd'T'HH:mm" : 'yyyy-MM-dd');

    const selectedDate = resolveDate(value);
    const timeValue = selectedDate ? format(selectedDate, 'HH:mm') : '09:00';

    const emitDate = (date: Date | undefined, closePopover: boolean) => {
        onDateChange?.(date);
        onChange?.(date ? format(date, effectiveValueFormat) : '');
        if (closePopover && date) {
            setOpen(false);
        }
    };

    const handleSelect = (date: Date | undefined) => {
        if (!date) {
            emitDate(undefined, false);
            return;
        }

        if (withTime) {
            const [hours, minutes] = timeValue.split(':').map(Number);
            const updated = new Date(date);
            updated.setHours(hours || 0, minutes || 0, 0, 0);
            emitDate(updated, false);
            return;
        }

        emitDate(date, true);
    };

    const handleTimeChange = (nextTime: string) => {
        if (!nextTime) {
            return;
        }

        const [hours, minutes] = nextTime.split(':').map(Number);
        const base = selectedDate ? new Date(selectedDate) : new Date();
        base.setHours(hours || 0, minutes || 0, 0, 0);
        emitDate(base, false);
    };

    const disabledMatcher =
        minDate || maxDate
            ? (date: Date) =>
                  (minDate ? date < minDate : false) ||
                  (maxDate ? date > maxDate : false)
            : undefined;

    return (
        <div className={cn('grid min-w-0 gap-2', containerClassName)}>
            {label !== undefined && label !== null && (
                <Label htmlFor={pickerId} className={labelClassName}>
                    {label}
                    {required && (
                        <span className="ml-0.5 text-destructive">*</span>
                    )}
                </Label>
            )}

            {name && (
                <input
                    type="hidden"
                    name={name}
                    value={
                        selectedDate
                            ? format(selectedDate, effectiveValueFormat)
                            : ''
                    }
                    required={required}
                />
            )}

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        id={pickerId}
                        type="button"
                        variant="outline"
                        disabled={disabled}
                        aria-invalid={error ? true : undefined}
                        className={cn(
                            'h-10 w-full min-w-0 justify-between overflow-hidden rounded-[10px] px-3 font-normal hover:border-primary/40 focus-visible:border-primary focus-visible:ring-primary/25 data-[state=open]:border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/20',
                            !selectedDate && 'text-muted-foreground',
                            error && 'border-destructive',
                            className,
                        )}
                    >
                        <span className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
                            <CalendarIcon
                                className={cn(
                                    'size-4 shrink-0',
                                    open || selectedDate
                                        ? 'text-primary'
                                        : 'text-muted-foreground',
                                )}
                            />
                            <span className="truncate">
                                {selectedDate
                                    ? format(
                                          selectedDate,
                                          effectiveDisplayFormat,
                                      )
                                    : placeholder}
                            </span>
                        </span>
                        {clearable && selectedDate && !disabled && (
                            <span
                                role="button"
                                tabIndex={0}
                                aria-label="Clear date"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelect(undefined);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleSelect(undefined);
                                    }
                                }}
                                className="ml-2 rounded-sm p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                            >
                                <X className="size-3.5" />
                            </span>
                        )}
                    </Button>
                </PopoverTrigger>

                <PopoverContent
                    align={align}
                    className={cn('w-auto p-0', contentClassName)}
                >
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleSelect}
                        defaultMonth={selectedDate}
                        disabled={disabledMatcher}
                        autoFocus
                        {...calendarProps}
                    />
                    {withTime && (
                        <div className="flex items-center justify-between gap-2 border-t border-border p-3">
                            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                <Clock className="size-3.5" />
                                <span>Time</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Input
                                    type="time"
                                    value={timeValue}
                                    onChange={(e) =>
                                        handleTimeChange(e.target.value)
                                    }
                                    className="h-8 w-auto text-xs focus-visible:border-primary focus-visible:ring-primary/25"
                                />
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="secondary"
                                    className="h-8 px-2.5 text-xs"
                                    onClick={() => setOpen(false)}
                                >
                                    Done
                                </Button>
                            </div>
                        </div>
                    )}
                </PopoverContent>
            </Popover>

            <InputError message={error} />
        </div>
    );
}
