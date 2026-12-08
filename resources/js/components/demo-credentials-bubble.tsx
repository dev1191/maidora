import { KeyRound, X } from 'lucide-react';
import { useState } from 'react';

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

export function DemoCredentialsBubble({ accounts, onSelect }: Props) {
    const [open, setOpen] = useState(false);

    if (accounts.length === 0) {
        return null;
    }

    return (
        <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2">
            {open && (
                <div className="w-80 rounded-xl border border-border bg-card p-4 text-sm shadow-lg">
                    <div className="mb-3 flex items-center justify-between">
                        <div>
                            <p className="font-semibold">Demo accounts</p>
                            <p className="text-xs text-muted-foreground">
                                Click a role to fill credentials.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close demo accounts"
                            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                    <div className="grid gap-2">
                        {accounts.map((account) => (
                            <button
                                key={account.role}
                                type="button"
                                onClick={() => {
                                    onSelect(account.email, account.password);
                                    setOpen(false);
                                }}
                                className="flex flex-col rounded-lg border border-border bg-background px-3 py-2 text-left transition-colors hover:border-primary hover:bg-primary/5"
                            >
                                <span className="font-medium text-foreground">
                                    {account.label}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {account.email}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
                <KeyRound className="size-4" />
                <span>Demo Login</span>
            </button>
        </div>
    );
}
