/* Hallmark · component: demo credentials popover · genre: modern-minimal · theme: existing auth tokens · states: 8 · contrast: paired semantic tokens; render unavailable · v2.0.0 */

import { KeyRound, X } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export type DemoAccount = {
    role: string;
    label: string;
    email: string;
    password: string;
};

type Props = {
    accounts: DemoAccount[];
    onSelect: (email: string, password: string) => void;
};

export const demoCredentialsTriggerClassName =
    'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors motion-reduce:transition-none hover:bg-primary/90 active:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[preview-state=hover]:bg-primary/90 data-[preview-state=focus]:outline-none data-[preview-state=focus]:ring-2 data-[preview-state=focus]:ring-ring data-[preview-state=focus]:ring-offset-2 data-[preview-state=pressed]:bg-primary/80';

export const demoCredentialsAccountClassName =
    'flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left text-foreground transition-colors motion-reduce:transition-none hover:bg-muted hover:text-foreground active:bg-muted/80 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-50 data-[preview-state=hover]:bg-muted data-[preview-state=hover]:text-foreground data-[preview-state=focus]:z-10 data-[preview-state=focus]:outline-none data-[preview-state=focus]:ring-2 data-[preview-state=focus]:ring-ring focus-visible:ring-inset data-[preview-state=pressed]:bg-muted/80';

const closeButtonClassName =
    'inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:bg-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

export function DemoCredentialsBubble({ accounts, onSelect }: Props) {
    const [open, setOpen] = useState(false);
    const accountsId = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);

    if (accounts.length === 0) {
        return null;
    }

    function closeBubble(): void {
        setOpen(false);
        triggerRef.current?.focus();
    }

    return (
        <div
            className="fixed inset-x-4 bottom-4 z-50 flex flex-col-reverse items-end gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-80"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && open) {
                    event.preventDefault();
                    closeBubble();
                }
            }}
        >
            <button
                ref={triggerRef}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={accountsId}
                onClick={() => setOpen((prev) => !prev)}
                className={`${demoCredentialsTriggerClassName} focus-visible:ring-2 active:bg-foreground/80 disabled:opacity-50 motion-reduce:transition-none`}
            >
                <KeyRound className="size-4" aria-hidden="true" />
                <span>Demo Login</span>
            </button>

            <div
                id={accountsId}
                role="dialog"
                aria-labelledby={`${accountsId}-title`}
                hidden={!open}
                className="w-full rounded-md border border-border bg-popover text-sm text-popover-foreground"
            >
                <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3">
                    <div className="min-w-0">
                        <h2
                            id={`${accountsId}-title`}
                            className="text-sm font-semibold text-foreground"
                        >
                            Demo accounts
                        </h2>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            Click a role to fill credentials.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close demo accounts"
                        className={closeButtonClassName}
                    >
                        <X className="size-4" aria-hidden="true" />
                    </button>
                </div>
                <div className="max-h-[min(26rem,calc(100dvh-8rem))] divide-y divide-border overflow-y-auto overscroll-contain">
                    {accounts.map((account) => (
                        <button
                            key={account.role}
                            type="button"
                            onClick={() => {
                                onSelect(account.email, account.password);
                                setOpen(false);
                            }}
                            className={`${demoCredentialsAccountClassName} focus-visible:ring-2 active:bg-accent/80 disabled:opacity-50 motion-reduce:transition-none`}
                        >
                            <span className="min-w-0">
                                <span className="block font-medium text-foreground">
                                    {account.label}
                                </span>
                                <span className="block truncate text-xs text-muted-foreground">
                                    {account.email}
                                </span>
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
