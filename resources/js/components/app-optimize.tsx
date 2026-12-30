import { router } from '@inertiajs/react';
import { Loader2, Trash2, Zap } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type OptimizeAction = 'optimize' | 'clear';

type AppOptimizeProps = {
    endpoint?: string;
    className?: string;
};

export function AppOptimize({
    endpoint = '/admin/system/optimize',
    className,
}: AppOptimizeProps) {
    const [running, setRunning] = useState<OptimizeAction | null>(null);

    function runAction(action: OptimizeAction) {
        if (running !== null) {
            return;
        }

        setRunning(action);
        router.post(
            endpoint,
            { action },
            {
                preserveScroll: true,
                onFinish: () => setRunning(null),
            },
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={running !== null}
                    title="Optimize & Cache"
                    aria-label="Optimize and cache menu"
                    className={className}
                >
                    {running !== null ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Zap className="h-4 w-4" />
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
                    System Cache
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    disabled={running !== null}
                    onSelect={() => runAction('optimize')}
                >
                    <Zap className="mr-2 h-4 w-4" />
                    Optimize Cache
                </DropdownMenuItem>
                <DropdownMenuItem
                    disabled={running !== null}
                    onSelect={() => runAction('clear')}
                    className="text-destructive focus:text-destructive"
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear Cache
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
