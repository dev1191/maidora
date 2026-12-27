import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import type { AddressFormData } from './types';

const HOME_SIZE_OPTIONS = [
    { value: '1rk', label: '1 RK' },
    { value: '1bhk', label: '1 BHK' },
    { value: '2bhk', label: '2 BHK' },
    { value: '3bhk', label: '3 BHK' },
    { value: '4bhk_plus', label: '4 BHK+' },
];

const HOME_PREFERENCE_OPTIONS = [
    { key: 'ring_bell', label: 'Ring bell' },
    { key: 'leave_at_door', label: 'Leave at door' },
    { key: 'call_on_arrival', label: 'Call on arrival' },
    { key: 'bring_supplies', label: 'Bring supplies' },
];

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
    function updateProfile(patch: Partial<AddressFormData['home_profile']>) {
        onFieldChange({
            home_profile: { ...data.home_profile, ...patch },
        });
    }

    function updatePreference(key: string, checked: boolean) {
        onFieldChange({
            home_preferences: { ...data.home_preferences, [key]: checked },
        });
    }

    return (
        <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic info</TabsTrigger>
                <TabsTrigger value="profile">Home profile</TabsTrigger>
                <TabsTrigger value="preferences">Home preferences</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="mt-4 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        id={`${idPrefix}-label`}
                        label="Label"
                        name="label"
                        value={data.label}
                        onChange={(e) =>
                            onFieldChange({ label: e.target.value })
                        }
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
                    <Label htmlFor={`${idPrefix}-instructions`}>
                        Instructions
                    </Label>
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
                {errors.is_default && (
                    <InputError message={errors.is_default} />
                )}
            </TabsContent>

            <TabsContent value="profile" className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                    <AppSelect
                        label="Home size"
                        value={data.home_profile.home_size}
                        onValueChange={(value) =>
                            updateProfile({ home_size: value })
                        }
                        options={HOME_SIZE_OPTIONS}
                        placeholder="Select size"
                    />
                    <AppInput
                        id={`${idPrefix}-rooms`}
                        label="Rooms"
                        type="number"
                        min={0}
                        value={data.home_profile.rooms}
                        onChange={(e) =>
                            updateProfile({ rooms: e.target.value })
                        }
                    />
                    <AppInput
                        id={`${idPrefix}-people`}
                        label="People"
                        type="number"
                        min={0}
                        value={data.home_profile.people}
                        onChange={(e) =>
                            updateProfile({ people: e.target.value })
                        }
                    />
                    <AppInput
                        id={`${idPrefix}-bathrooms`}
                        label="Bathrooms"
                        type="number"
                        min={0}
                        value={data.home_profile.bathrooms}
                        onChange={(e) =>
                            updateProfile({ bathrooms: e.target.value })
                        }
                    />
                    <AppInput
                        id={`${idPrefix}-balconies`}
                        label="Balconies"
                        type="number"
                        min={0}
                        value={data.home_profile.balconies}
                        onChange={(e) =>
                            updateProfile({ balconies: e.target.value })
                        }
                    />
                    <div className="flex items-end pb-2">
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id={`${idPrefix}-pets`}
                                checked={data.home_profile.pets}
                                onCheckedChange={(checked) =>
                                    updateProfile({ pets: checked === true })
                                }
                            />
                            <Label
                                htmlFor={`${idPrefix}-pets`}
                                className="text-sm font-normal"
                            >
                                Has pets
                            </Label>
                        </div>
                    </div>
                </div>
                <AppInput
                    id={`${idPrefix}-profile-notes`}
                    label="Home notes"
                    value={data.home_profile.notes}
                    onChange={(e) => updateProfile({ notes: e.target.value })}
                />
            </TabsContent>

            <TabsContent value="preferences" className="mt-4">
                <div className="grid grid-cols-2 gap-3">
                    {HOME_PREFERENCE_OPTIONS.map((pref) => (
                        <div key={pref.key} className="flex items-center gap-2">
                            <Checkbox
                                id={`${idPrefix}-pref-${pref.key}`}
                                checked={Boolean(
                                    data.home_preferences[pref.key],
                                )}
                                onCheckedChange={(checked) =>
                                    updatePreference(pref.key, checked === true)
                                }
                            />
                            <Label
                                htmlFor={`${idPrefix}-pref-${pref.key}`}
                                className="text-sm font-normal"
                            >
                                {pref.label}
                            </Label>
                        </div>
                    ))}
                </div>
            </TabsContent>
        </Tabs>
    );
}
