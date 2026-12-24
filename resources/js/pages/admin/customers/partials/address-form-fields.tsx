import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { AddressFormData } from './types';

export function AddressFormFields({
    idPrefix,
    data,
    errors,
    onFieldChange,
}: {
    idPrefix: string;
    data: AddressFormData;
    errors: Partial<Record<keyof AddressFormData, string>>;
    onFieldChange: (patch: Partial<AddressFormData>) => void;
}) {
    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2">
                <AppInput
                    id={`${idPrefix}-label`}
                    label="Label"
                    name="label"
                    value={data.label}
                    onChange={(e) => onFieldChange({ label: e.target.value })}
                    error={errors.label}
                    required
                />
                <AppInput
                    id={`${idPrefix}-address-text`}
                    label="Address"
                    name="address_text"
                    value={data.address_text}
                    onChange={(e) =>
                        onFieldChange({ address_text: e.target.value })
                    }
                    error={errors.address_text}
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <AppInput
                    id={`${idPrefix}-latitude`}
                    label="Latitude"
                    name="latitude"
                    type="number"
                    inputMode="decimal"
                    step="any"
                    className="tabular-nums"
                    value={data.latitude}
                    onChange={(e) =>
                        onFieldChange({ latitude: e.target.value })
                    }
                    error={errors.latitude}
                    required
                />
                <AppInput
                    id={`${idPrefix}-longitude`}
                    label="Longitude"
                    name="longitude"
                    type="number"
                    inputMode="decimal"
                    step="any"
                    className="tabular-nums"
                    value={data.longitude}
                    onChange={(e) =>
                        onFieldChange({ longitude: e.target.value })
                    }
                    error={errors.longitude}
                    required
                />
            </div>

            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-instructions`}>Instructions</Label>
                <Textarea
                    id={`${idPrefix}-instructions`}
                    name="instructions"
                    className="min-h-20"
                    value={data.instructions}
                    onChange={(e) =>
                        onFieldChange({ instructions: e.target.value })
                    }
                    aria-invalid={errors.instructions ? true : undefined}
                />
                <InputError message={errors.instructions} />
            </div>

            <div className="flex items-center gap-2">
                <Checkbox
                    id={`${idPrefix}-default`}
                    checked={data.is_default}
                    onCheckedChange={(checked) =>
                        onFieldChange({ is_default: checked === true })
                    }
                />
                <Label
                    htmlFor={`${idPrefix}-default`}
                    className="text-sm font-normal"
                >
                    Default address
                </Label>
            </div>
            {errors.is_default && <InputError message={errors.is_default} />}
        </>
    );
}
