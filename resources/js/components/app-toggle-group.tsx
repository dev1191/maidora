import type * as React from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

export type AppToggleGroupOption = {
    label: React.ReactNode;
    value: string;
    disabled?: boolean;
};

type Props = {
    value: string;
    onValueChange: (value: string) => void;
    options: AppToggleGroupOption[];
    variant?: 'default' | 'outline';
    size?: 'default' | 'sm' | 'lg';
    className?: string;
};

export function AppToggleGroup({
    value,
    onValueChange,
    options,
    variant = 'outline',
    size = 'sm',
    className,
}: Props) {
    return (
        <ToggleGroup
            type="single"
            value={value}
            onValueChange={(val) => {
                if (val) {
                    onValueChange(val);
                }
            }}
            variant={variant}
            size={size}
            className={className}
        >
            {options.map((option) => (
                <ToggleGroupItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className="hover:bg-secondary hover:text-secondary-foreground data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                    {option.label}
                </ToggleGroupItem>
            ))}
        </ToggleGroup>
    );
}
