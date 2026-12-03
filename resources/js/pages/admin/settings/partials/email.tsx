import { AppInput } from "@/components/app-input";
import { AppSelect } from "@/components/app-select";
import InputError from "@/components/input-error";
import PasswordInput from "@/components/password-input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export type EmailSettingsData = {
    mailer: string;
    host: string;
    port: number;
    username: string;
    password: string;
    has_password?: boolean;
    encryption: string;
    from_address: string;
    from_name: string;
    api_key: string;
    has_api_key?: boolean;
};

type Props = {
    data: EmailSettingsData;
    errors: Partial<Record<keyof EmailSettingsData, string>>;
    onChange: <K extends keyof EmailSettingsData>(
        key: K,
        value: EmailSettingsData[K],
    ) => void;
};

export function EmailSettingsTab({ data, errors, onChange }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Email & SMTP Settings</CardTitle>
                <CardDescription>
                    Configure outgoing mail driver, SMTP credentials, and sender
                    identity.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
                <AppSelect
                    label="Mailer"
                    value={data.mailer}
                    onValueChange={(value) => onChange("mailer", value)}
                    options={[
                        { value: "smtp", label: "SMTP" },
                        { value: "resend", label: "Resend" },
                        { value: "postmark", label: "Postmark" },
                        { value: "ses", label: "Amazon SES" },
                        { value: "mailgun", label: "Mailgun" },
                    ]}
                    error={errors.mailer}
                />
                {data.mailer === "smtp" && (
                    <>
                        <AppInput
                            label="SMTP Host"
                            placeholder="smtp.mailgun.org"
                            value={data.host}
                            onChange={(e) => onChange("host", e.target.value)}
                            error={errors.host}
                        />
                        <AppInput
                            label="SMTP Port"
                            type="number"
                            min="1"
                            max="65535"
                            value={String(data.port)}
                            onChange={(e) =>
                                onChange("port", Number(e.target.value) || 587)
                            }
                            error={errors.port}
                        />
                        <AppInput
                            label="SMTP Username"
                            placeholder="postmaster@example.com"
                            value={data.username}
                            onChange={(e) =>
                                onChange("username", e.target.value)
                            }
                            error={errors.username}
                        />
                        <div className="grid gap-2">
                            <Label htmlFor="email-password">
                                SMTP Password
                            </Label>
                            <PasswordInput
                                id="email-password"
                                className="h-10 rounded-[10px]"
                                value={data.password}
                                placeholder={
                                    data.has_password
                                        ? "Leave blank to keep existing password"
                                        : "Enter SMTP password"
                                }
                                onChange={(e) =>
                                    onChange("password", e.target.value)
                                }
                            />
                            <InputError message={errors.password} />
                        </div>
                        <AppSelect
                            label="Encryption"
                            value={data.encryption || "none"}
                            onValueChange={(value) =>
                                onChange(
                                    "encryption",
                                    value === "none" ? "" : value,
                                )
                            }
                            options={[
                                { value: "tls", label: "TLS" },
                                { value: "ssl", label: "SSL" },
                                { value: "none", label: "None" },
                            ]}
                            error={errors.encryption}
                        />
                    </>
                )}
                <AppInput
                    label="From Address"
                    type="email"
                    value={data.from_address}
                    onChange={(e) => onChange("from_address", e.target.value)}
                    error={errors.from_address}
                />
                <AppInput
                    label="From Name"
                    value={data.from_name}
                    onChange={(e) => onChange("from_name", e.target.value)}
                    error={errors.from_name}
                />
                {['resend', 'postmark', 'ses', 'mailgun'].includes(
                    data.mailer,
                ) && (
                    <div className="space-y-1.5 sm:col-span-3">
                        <Label htmlFor="email-api-key">
                            API Key
                            {data.has_api_key ? " (saved)" : ""}
                        </Label>
                        <PasswordInput
                            id="email-api-key"
                            placeholder={
                                data.has_api_key
                                    ? "Leave blank to keep existing key"
                                    : "re_..."
                            }
                            value={data.api_key}
                            onChange={(e) =>
                                onChange("api_key", e.target.value)
                            }
                        />
                        <InputError message={errors.api_key} />
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
