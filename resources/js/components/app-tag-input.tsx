import { X } from 'lucide-react';
import { type KeyboardEvent, useId, useState } from 'react';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export type AppTagInputProps = {
    id?: string;
    label?: string;
    value: string[];
    onChange: (tags: string[]) => void;
    placeholder?: string;
    error?: string;
    helperText?: string;
    inputMode?: 'text' | 'numeric';
    disabled?: boolean;
    className?: string;
};

export function AppTagInput({
    id,
    label,
    value,
    onChange,
    placeholder = 'Type and press Enter',
    error,
    helperText,
    inputMode = 'text',
    disabled = false,
    className,
}: AppTagInputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [draft, setDraft] = useState('');

    const addTag = (raw: string) => {
        const parts = raw
            .split(',')
            .map((part) => part.trim())
            .filter(Boolean);

        if (parts.length === 0) {
            return;
        }

        const next = [...value];
        for (const part of parts) {
            if (!next.includes(part)) {
                next.push(part);
            }
        }

        onChange(next);
        setDraft('');
    };

    const removeTag = (tag: string) => {
        onChange(value.filter((item) => item !== tag));
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();
            addTag(draft);
            return;
        }

        if (event.key === 'Backspace' && draft === '' && value.length > 0) {
            onChange(value.slice(0, -1));
        }
    };

    return (
        <div className={cn('grid gap-2', className)}>
            {label && <Label htmlFor={inputId}>{label}</Label>}
            <div
                className={cn(
                    'flex min-h-10 flex-wrap items-center gap-1.5 rounded-[10px] border border-input bg-background px-2.5 py-1.5 text-sm shadow-xs transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25',
                    error &&
                        'border-destructive focus-within:border-destructive',
                    disabled && 'cursor-not-allowed opacity-50',
                )}
            >
                {value.map((tag) => (
                    <Badge
                        key={tag}
                        variant="secondary"
                        className="gap-1 pr-1.5 text-xs font-medium"
                    >
                        <span>{tag}</span>
                        {!disabled && (
                            <button
                                type="button"
                                aria-label={`Remove ${tag}`}
                                onClick={() => removeTag(tag)}
                                className="rounded-sm p-0.5 hover:bg-foreground/10 focus-visible:outline-none"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        )}
                    </Badge>
                ))}
                <input
                    id={inputId}
                    type="text"
                    inputMode={inputMode}
                    disabled={disabled}
                    value={draft}
                    placeholder={value.length === 0 ? placeholder : ''}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={() => {
                        if (draft.trim() !== '') {
                            addTag(draft);
                        }
                    }}
                    className="min-w-24 flex-1 bg-transparent py-0.5 text-sm outline-none placeholder:text-muted-foreground"
                />
            </div>
            {helperText && !error && (
                <p className="text-xs text-muted-foreground">{helperText}</p>
            )}
            <InputError message={error} />
        </div>
    );
}
