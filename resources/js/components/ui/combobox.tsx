import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from '@/components/ui/input-group';
import { cn } from '@/lib/utils';

type ComboboxContextValue = {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    value: string;
    onSelectValue: (nextValue: string, label?: string) => void;
    query: string;
    setQuery: React.Dispatch<React.SetStateAction<string>>;
    disabled: boolean;
    containerRef: React.RefObject<HTMLDivElement | null>;
};

const ComboboxContext = React.createContext<ComboboxContextValue | null>(null);

function useComboboxContext() {
    const context = React.useContext(ComboboxContext);
    if (!context) {
        throw new Error('Combobox components must be used within <Combobox>.');
    }

    return context;
}

export type ComboboxProps = {
    value?: string;
    displayValue?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    className?: string;
    children: React.ReactNode;
};

function Combobox({
    value: controlledValue,
    displayValue,
    defaultValue = '',
    onValueChange,
    open: controlledOpen,
    onOpenChange,
    disabled = false,
    className,
    children,
}: ComboboxProps) {
    const [uncontrolledValue, setUncontrolledValue] =
        React.useState(defaultValue);
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
    const [query, setQuery] = React.useState(
        displayValue ?? controlledValue ?? defaultValue,
    );
    const containerRef = React.useRef<HTMLDivElement | null>(null);

    const isValueControlled = controlledValue !== undefined;
    const value = isValueControlled ? controlledValue : uncontrolledValue;

    const isOpenControlled = controlledOpen !== undefined;
    const open = isOpenControlled ? controlledOpen : uncontrolledOpen;

    React.useEffect(() => {
        if (!open) {
            setQuery(displayValue ?? value);
        }
    }, [displayValue, open, value]);

    const setOpen: React.Dispatch<React.SetStateAction<boolean>> =
        React.useCallback(
            (next) => {
                const resolved = typeof next === 'function' ? next(open) : next;
                if (!isOpenControlled) {
                    setUncontrolledOpen(resolved);
                }
                onOpenChange?.(resolved);
            },
            [isOpenControlled, onOpenChange, open],
        );

    const onSelectValue = React.useCallback(
        (nextValue: string, label?: string) => {
            if (!isValueControlled) {
                setUncontrolledValue(nextValue);
            }
            onValueChange?.(nextValue);
            setQuery(label ?? nextValue);
            setOpen(false);
        },
        [isValueControlled, onValueChange, setOpen],
    );

    React.useEffect(() => {
        if (!open) {
            return;
        }

        function handlePointerDown(event: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handlePointerDown);

        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
        };
    }, [open, setOpen]);

    return (
        <ComboboxContext.Provider
            value={{
                open,
                setOpen,
                value,
                onSelectValue,
                query,
                setQuery,
                disabled,
                containerRef,
            }}
        >
            <div ref={containerRef} className={cn('relative w-full', className)}>
                {children}
            </div>
        </ComboboxContext.Provider>
    );
}

function ComboboxInput({
    className,
    disabled: propDisabled = false,
    showTrigger = true,
    showClear = false,
    onChange,
    onFocus,
    onKeyDown,
    ...props
}: Omit<React.ComponentProps<'input'>, 'value'> & {
    showTrigger?: boolean;
    showClear?: boolean;
}) {
    const {
        open,
        setOpen,
        value,
        onSelectValue,
        query,
        setQuery,
        disabled: ctxDisabled,
    } = useComboboxContext();

    const isDisabled = propDisabled || ctxDisabled;

    return (
        <InputGroup className={cn('h-10 rounded-[10px]', className)}>
            <InputGroupInput
                role="combobox"
                aria-expanded={open}
                aria-autocomplete="list"
                disabled={isDisabled}
                value={query}
                onFocus={(e) => {
                    if (!isDisabled) {
                        setOpen(true);
                    }
                    onFocus?.(e);
                }}
                onChange={(e) => {
                    setQuery(e.target.value);
                    if (!open) {
                        setOpen(true);
                    }
                    onChange?.(e);
                }}
                onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                        setOpen(false);
                    }
                    onKeyDown?.(e);
                }}
                {...props}
            />
            <InputGroupAddon align="inline-end">
                {showClear && (query.length > 0 || value.length > 0) && (
                    <InputGroupButton
                        size="icon-xs"
                        variant="ghost"
                        aria-label="Clear selection"
                        disabled={isDisabled}
                        onClick={() => {
                            onSelectValue('', '');
                            setQuery('');
                        }}
                    >
                        <XIcon className="size-3.5" />
                    </InputGroupButton>
                )}
                {showTrigger && (
                    <InputGroupButton
                        size="icon-xs"
                        variant="ghost"
                        aria-label="Toggle options"
                        disabled={isDisabled}
                        onClick={() => setOpen((prev) => !prev)}
                    >
                        <ChevronDownIcon className="size-4 text-muted-foreground" />
                    </InputGroupButton>
                )}
            </InputGroupAddon>
        </InputGroup>
    );
}

function ComboboxContent({
    className,
    children,
    ...props
}: React.ComponentProps<'div'>) {
    const { open } = useComboboxContext();

    if (!open) {
        return null;
    }

    return (
        <div
            data-slot="combobox-content"
            className={cn(
                'absolute top-full right-0 left-0 z-50 mt-1.5 max-h-72 overflow-y-auto rounded-[10px] border border-border bg-popover p-1 text-popover-foreground shadow-md',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

function ComboboxList({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            role="listbox"
            data-slot="combobox-list"
            className={cn('grid gap-0.5', className)}
            {...props}
        />
    );
}

function ComboboxItem({
    value: itemValue,
    label,
    disabled = false,
    className,
    children,
    onClick,
    ...props
}: React.ComponentProps<'button'> & {
    value: string;
    label?: string;
}) {
    const { value, onSelectValue } = useComboboxContext();
    const isSelected = value === itemValue;
    const displayLabel =
        label ?? (typeof children === 'string' ? children : itemValue);

    return (
        <button
            type="button"
            role="option"
            aria-selected={isSelected}
            disabled={disabled}
            data-slot="combobox-item"
            className={cn(
                'relative flex w-full cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-left text-sm outline-hidden select-none hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10 focus-visible:text-primary active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50',
                isSelected && 'bg-primary/10 font-medium text-primary',
                className,
            )}
            onClick={(e) => {
                onSelectValue(itemValue, displayLabel);
                onClick?.(e);
            }}
            {...props}
        >
            <span className="truncate">{children}</span>
            {isSelected && (
                <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center text-primary">
                    <CheckIcon className="size-4" />
                </span>
            )}
        </button>
    );
}

function ComboboxEmpty({
    className,
    children = 'No results found.',
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="combobox-empty"
            className={cn(
                'py-3 text-center text-sm text-muted-foreground',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

function ComboboxGroup({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="combobox-group"
            className={cn('grid gap-0.5', className)}
            {...props}
        />
    );
}

function ComboboxLabel({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="combobox-label"
            className={cn(
                'px-2 py-1.5 text-xs font-medium text-muted-foreground',
                className,
            )}
            {...props}
        />
    );
}

function ComboboxSeparator({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="combobox-separator"
            className={cn('-mx-1 my-1 h-px bg-border', className)}
            {...props}
        />
    );
}

export {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
    ComboboxList,
    ComboboxSeparator,
};
