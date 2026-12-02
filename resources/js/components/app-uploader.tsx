import { ImagePlus, Trash2, Upload, User } from 'lucide-react';
import type * as React from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import InputError from '@/components/input-error';
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
    AttachmentTrigger,
} from '@/components/ui/attachment';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export type AppUploaderVariant = 'avatar' | 'image';

export type AppUploaderProps = {
    id?: string;
    name?: string;
    variant?: AppUploaderVariant;
    label?: React.ReactNode;
    description?: React.ReactNode;
    error?: string;
    value?: File | string | null;
    defaultValue?: string | null;
    onChange?: (file: File | null) => void;
    onRemove?: () => void;
    accept?: string;
    maxSizeMB?: number;
    fallback?: React.ReactNode;
    disabled?: boolean;
    required?: boolean;
    containerClassName?: string;
    labelClassName?: string;
    className?: string;
};

function formatFileSize(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AppUploader({
    id,
    name,
    variant = 'image',
    label,
    description = 'PNG, JPG or WEBP',
    error,
    value,
    defaultValue = null,
    onChange,
    onRemove,
    accept = 'image/*',
    maxSizeMB,
    fallback,
    disabled = false,
    required = false,
    containerClassName,
    labelClassName,
    className,
}: AppUploaderProps) {
    const generatedId = useId();
    const inputId = id ?? name ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [localError, setLocalError] = useState<string | undefined>(undefined);
    const [objectUrl, setObjectUrl] = useState<string | null>(null);

    const activeValue = value !== undefined ? value : defaultValue;

    useEffect(() => {
        if (!(activeValue instanceof File)) {
            setObjectUrl(null);
            return;
        }

        const url = URL.createObjectURL(activeValue);
        setObjectUrl(url);

        return () => {
            URL.revokeObjectURL(url);
        };
    }, [activeValue]);

    const previewUrl =
        activeValue instanceof File
            ? objectUrl
            : typeof activeValue === 'string' && activeValue.length > 0
              ? activeValue
              : null;

    const fileName =
        activeValue instanceof File
            ? activeValue.name
            : previewUrl
              ? (previewUrl.split('/').pop()?.split('?')[0] ?? 'Uploaded image')
              : null;

    const fileMeta =
        activeValue instanceof File
            ? formatFileSize(activeValue.size)
            : previewUrl
              ? 'Current image'
              : null;

    const displayError = error ?? localError;

    function openPicker() {
        if (disabled) {
            return;
        }

        inputRef.current?.click();
    }

    function handleFile(file: File | null) {
        if (!file) {
            return;
        }

        if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
            setLocalError(`File must be smaller than ${maxSizeMB} MB.`);
            return;
        }

        setLocalError(undefined);
        onChange?.(file);
    }

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        handleFile(file);
    }

    function handleRemove() {
        setLocalError(undefined);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
        onChange?.(null);
        onRemove?.();
    }

    function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
        if (!disabled) {
            setIsDragging(true);
        }
    }

    function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(false);
    }

    function handleDrop(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragging(false);
        if (disabled) {
            return;
        }

        const file = e.dataTransfer.files?.[0] ?? null;
        handleFile(file);
    }

    return (
        <div className={cn('grid gap-2', containerClassName)}>
            {label !== undefined && label !== null && (
                <Label htmlFor={inputId} className={labelClassName}>
                    {label}
                </Label>
            )}

            <input
                ref={inputRef}
                id={inputId}
                name={name}
                type="file"
                accept={accept}
                disabled={disabled}
                required={required && !previewUrl}
                onChange={handleInputChange}
                className="sr-only"
            />

            {variant === 'avatar' ? (
                <Attachment
                    state={
                        displayError ? 'error' : previewUrl ? 'done' : 'idle'
                    }
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        'w-full items-center gap-3 rounded-[10px] p-3',
                        isDragging && 'border-primary bg-primary/5',
                        className,
                    )}
                >
                    <Avatar className="size-12 shrink-0 border border-border">
                        {previewUrl && (
                            <AvatarImage
                                src={previewUrl}
                                alt={fileName ?? 'Avatar preview'}
                                className="object-cover"
                            />
                        )}
                        <AvatarFallback className="bg-secondary text-primary">
                            {fallback ?? <User className="size-5" />}
                        </AvatarFallback>
                    </Avatar>

                    <AttachmentContent>
                        <AttachmentTitle>
                            {fileName ?? 'Upload avatar'}
                        </AttachmentTitle>
                        <AttachmentDescription>
                            {fileMeta ?? description}
                        </AttachmentDescription>
                    </AttachmentContent>

                    <AttachmentActions className="gap-1.5">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={disabled}
                            onClick={openPicker}
                            className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                        >
                            <Upload className="size-3.5" />
                            {previewUrl ? 'Change' : 'Upload'}
                        </Button>
                        {previewUrl && (
                            <AttachmentAction
                                type="button"
                                aria-label="Remove avatar"
                                disabled={disabled}
                                onClick={handleRemove}
                                className="size-8 text-muted-foreground hover:text-destructive"
                            >
                                <Trash2 className="size-4" />
                            </AttachmentAction>
                        )}
                    </AttachmentActions>
                </Attachment>
            ) : previewUrl ? (
                <Attachment
                    state={displayError ? 'error' : 'done'}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        'w-full items-center gap-3 rounded-[10px] border-primary/30 p-2.5',
                        isDragging && 'border-primary bg-primary/5',
                        className,
                    )}
                >
                    <AttachmentMedia variant="image" className="size-12">
                        <img
                            src={previewUrl}
                            alt={fileName ?? 'Uploaded image'}
                        />
                    </AttachmentMedia>

                    <AttachmentContent>
                        <AttachmentTitle>
                            {fileName ?? 'Uploaded image'}
                        </AttachmentTitle>
                        <AttachmentDescription>
                            {fileMeta ?? description}
                        </AttachmentDescription>
                    </AttachmentContent>

                    <AttachmentActions className="gap-1">
                        <AttachmentAction
                            type="button"
                            aria-label="Replace image"
                            disabled={disabled}
                            onClick={openPicker}
                            className="size-8 text-primary hover:bg-primary/10 hover:text-primary"
                        >
                            <Upload className="size-4" />
                        </AttachmentAction>
                        <AttachmentAction
                            type="button"
                            aria-label="Remove image"
                            disabled={disabled}
                            onClick={handleRemove}
                            className="size-8 text-muted-foreground hover:text-destructive"
                        >
                            <Trash2 className="size-4" />
                        </AttachmentAction>
                    </AttachmentActions>
                </Attachment>
            ) : (
                <Attachment
                    state={displayError ? 'error' : 'idle'}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        'w-full cursor-pointer items-center gap-3 rounded-[10px] p-4 hover:border-primary/50 hover:bg-secondary/50',
                        isDragging && 'border-primary bg-primary/5',
                        disabled && 'cursor-not-allowed opacity-50',
                        className,
                    )}
                >
                    <AttachmentTrigger
                        onClick={openPicker}
                        disabled={disabled}
                        className="focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
                        aria-label={
                            typeof label === 'string'
                                ? `Upload ${label}`
                                : 'Upload image'
                        }
                    />
                    <AttachmentMedia
                        variant="icon"
                        className="size-10 bg-secondary text-primary"
                    >
                        <ImagePlus className="size-4 text-primary" />
                    </AttachmentMedia>
                    <AttachmentContent>
                        <AttachmentTitle>
                            Click or drag image to upload
                        </AttachmentTitle>
                        <AttachmentDescription>
                            {description}
                            {maxSizeMB ? ` (max ${maxSizeMB} MB)` : ''}
                        </AttachmentDescription>
                    </AttachmentContent>
                </Attachment>
            )}

            <InputError message={displayError} />
        </div>
    );
}
