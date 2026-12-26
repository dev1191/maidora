import { format, isValid, parse, parseISO } from 'date-fns';
import { CalendarIcon, X } from 'lucide-react';
import type * as React from 'react';
import { useId, useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type DateRangeValue = {
    from: string;
    to: string;
};

export type AppDateRangePickerProps = {
    id?: string;
    label?: React.ReactNode;
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
    placeholder?: string;
    clearable?: boolean;
    disabled?: boolean;
    containerClassName?: string;
    className?: string;
    align?: React.ComponentProps<typeof PopoverContent>['align'];
};

function parseDateValue(value: string | undefined): Date | undefined {
    if (!value || value.trim() === '') {
        return undefined;
    }
    const trimmed = value.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        const parsed = parse(trimmed, 'yyyy-MM-dd', new Date());
        return isValid(parsed) ? parsed : undefined;
    }
    const iso = parseISO(trimmed);
    return isValid(iso) ? iso : undefined;
}

export function AppDateRangePicker({
    id,
    label,
    value,
    onChange,
    placeholder = 'Select date range',
    clearable = true,
    disabled = false,
    containerClassName,
    className,
    align = 'start',
}: AppDateRangePickerProps) {
    const generatedId = useId();
    const triggerId = id ?? generatedId;
    const [open, setOpen] = useState(false);

    const selected: DateRange | undefined =
        value.from || value.to
            ? {
                  from: parseDateValue(value.from),
                  to: parseDateValue(value.to),
              }
            : undefined;

    const displayText = selected?.from
        ? selected.to
            ? `${format(selected.from, 'MMM d, yyyy')} – ${format(selected.to, 'MMM d, yyyy')}`
            : format(selected.from, 'MMM d, yyyy')
        : placeholder;

    function handleSelect(range: DateRange | undefined) {
        const fromStr = range?.from ? format(range.from, 'yyyy-MM-dd') : '';
        const toStr = range?.to ? format(range.to, 'yyyy-MM-dd') : '';
        onChange({ from: fromStr, to: toStr });
        if (
            range?.from &&
            range?.to &&
            range.from.getTime() !== range.to.getTime()
        ) {
            setOpen(false);
        }
    }

    const hasValue = Boolean(value.from || value.to);

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label && <Label htmlFor={triggerId}>{label}</Label>}
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        id={triggerId}
                        type="button"
                        variant="outline"
                        disabled={disabled}
                        className={cn(
                            'h-10 w-full justify-between rounded-[10px] px-3 text-left text-sm font-normal',
                            !hasValue && 'text-muted-foreground',
                            className,
                        )}
                    >
                        <span className="inline-flex min-w-0 items-center gap-2 truncate">
                            <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
                            <span className="truncate">{displayText}</span>
                        </span>
                        {clearable && hasValue && (
                            <span
                                role="button"
                                tabIndex={0}
                                aria-label="Clear date range"
                                className="ml-2 rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onChange({ from: '', to: '' });
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.stopPropagation();
                                        onChange({ from: '', to: '' });
                                    }
                                }}
                            >
                                <X className="size-3.5" />
                            </span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent align={align} className="w-auto p-0">
                    <Calendar
                        mode="range"
                        numberOfMonths={2}
                        selected={selected}
                        onSelect={handleSelect}
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
}
