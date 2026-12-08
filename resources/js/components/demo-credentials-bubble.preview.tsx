import { KeyRound } from 'lucide-react';
import {
    demoCredentialsAccountClassName,
    demoCredentialsTriggerClassName,
} from '@/components/demo-credentials-bubble';

const previewStates = [
    { label: 'Default', previewState: 'default', disabled: false },
    { label: 'Hover', previewState: 'hover', disabled: false },
    { label: 'Focus visible', previewState: 'focus', disabled: false },
    { label: 'Active', previewState: 'pressed', disabled: false },
    { label: 'Disabled', previewState: 'default', disabled: true },
] as const;

export default function DemoCredentialsBubblePreview() {
    return (
        <main className="min-h-svh bg-background p-6 text-foreground sm:p-8">
            <div className="mx-auto grid max-w-3xl gap-6">
                <h1 className="text-xl font-semibold">
                    Demo login control states
                </h1>
                <div className="divide-y divide-border">
                    {previewStates.map((state) => (
                        <section
                            key={state.label}
                            className="grid gap-3 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-center"
                        >
                            <h2 className="text-sm font-medium">
                                {state.label}
                            </h2>
                            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
                                <button
                                    type="button"
                                    disabled={state.disabled}
                                    data-preview-state={state.previewState}
                                    className={demoCredentialsTriggerClassName}
                                >
                                    <KeyRound
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                    <span>Demo Login</span>
                                </button>
                                <button
                                    type="button"
                                    disabled={state.disabled}
                                    data-preview-state={state.previewState}
                                    className={demoCredentialsAccountClassName}
                                >
                                    <span className="min-w-0">
                                        <span className="block font-medium text-foreground">
                                            Operations manager
                                        </span>
                                        <span className="block truncate text-xs text-muted-foreground">
                                            demo@example.test
                                        </span>
                                    </span>
                                </button>
                            </div>
                        </section>
                    ))}
                </div>
                <div className="grid gap-1 text-sm text-muted-foreground">
                    <p>
                        Loading: not applicable; selecting an account sends no
                        request.
                    </p>
                    <p>
                        Error: not applicable; selecting an account sends no
                        request.
                    </p>
                    <p>
                        Success: not applicable; selecting an account only
                        prefills the login form.
                    </p>
                </div>
            </div>
        </main>
    );
}
