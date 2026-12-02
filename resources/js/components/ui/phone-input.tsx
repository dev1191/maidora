import intlTelInput, {
    type Iti,
    type SomeOptions,
} from 'intl-tel-input/intlTelInputWithUtils';
import 'intl-tel-input/styles';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type PhoneInputProps = {
    id?: string;
    name?: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onValidityChange?: (isValid: boolean) => void;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    defaultCountry?: SomeOptions['initialCountry'];
    className?: string;
};

export function PhoneInput({
    id,
    name,
    value,
    defaultValue = '',
    onChange,
    onValidityChange,
    placeholder,
    required = false,
    disabled = false,
    defaultCountry = 'np',
    className,
}: PhoneInputProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const itiRef = useRef<Iti | null>(null);
    const onChangeRef = useRef(onChange);
    const onValidityChangeRef = useRef(onValidityChange);

    onChangeRef.current = onChange;
    onValidityChangeRef.current = onValidityChange;

    const [submittedValue, setSubmittedValue] = useState<string>(
        value ?? defaultValue,
    );

    useEffect(() => {
        const input = inputRef.current;
        if (!input) {
            return;
        }

        const iti = intlTelInput(input, {
            initialCountry: defaultCountry,
            separateDialCode: true,
            strictMode: true,
            containerClass: 'w-full',
        });

        itiRef.current = iti;

        const initial = value ?? defaultValue;
        if (initial) {
            iti.setNumber(initial);
            setSubmittedValue(iti.getNumber() || initial);
        }

        const syncValue = () => {
            const nextValue = iti.getNumber() || input.value.trim();
            setSubmittedValue(nextValue);
            onChangeRef.current?.(nextValue);
            if (onValidityChangeRef.current) {
                onValidityChangeRef.current(Boolean(iti.isValidNumber()));
            }
        };

        input.addEventListener('input', syncValue);
        input.addEventListener('countrychange', syncValue);

        return () => {
            input.removeEventListener('input', syncValue);
            input.removeEventListener('countrychange', syncValue);
            iti.destroy();
            itiRef.current = null;
        };
    }, [defaultCountry]);

    useEffect(() => {
        const iti = itiRef.current;
        if (value === undefined || !iti) {
            return;
        }

        const current = iti.getNumber() || inputRef.current?.value || '';
        if (value !== current) {
            iti.setNumber(value);
            setSubmittedValue(iti.getNumber() || value);
        }
    }, [value]);

    return (
        <div className="w-full">
            <input
                ref={inputRef}
                id={id}
                type="tel"
                defaultValue={value ?? defaultValue}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                className={cn(
                    'flex h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30',
                    'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
                    'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
                    className,
                )}
            />
            {name && <input type="hidden" name={name} value={submittedValue} />}
        </div>
    );
}
