import { Home } from 'lucide-react';
import {
    SidebarMenuButton,
    SidebarProvider,
} from '@/components/ui/sidebar';
import { navItemClassName } from '@/components/nav-main';

const states = [
    { label: 'Default', previewState: 'default', isActive: false },
    { label: 'Hover', previewState: 'hover', isActive: true },
    { label: 'Focus visible', previewState: 'focus', isActive: true },
    { label: 'Press', previewState: 'pressed', isActive: true },
    {
        label: 'Disabled',
        previewState: 'disabled',
        isActive: true,
        disabled: true,
    },
] as const;

export default function SidebarMenuButtonPreview() {
    return (
        <SidebarProvider defaultOpen className="min-h-0 w-fit">
            <div className="bg-sidebar text-sidebar-foreground grid w-72 gap-2 rounded-lg border p-3">
                <h2 className="text-sm font-medium">Navigation item</h2>
                {states.map((state) => (
                    <div key={state.label} className="grid gap-1">
                        <span className="text-xs">{state.label}</span>
                        <SidebarMenuButton
                            type="button"
                            isActive={state.isActive}
                            disabled={'disabled' in state && state.disabled}
                            data-preview-state={state.previewState}
                            className={`${navItemClassName} data-[preview-state=hover]:bg-primary/90 data-[preview-state=hover]:text-primary-foreground data-[preview-state=focus]:ring-2 data-[preview-state=focus]:ring-sidebar-ring data-[preview-state=pressed]:bg-primary/80 data-[preview-state=pressed]:text-primary-foreground`}
                        >
                            <Home aria-hidden="true" />
                            <span>Current page</span>
                        </SidebarMenuButton>
                    </div>
                ))}
                {['Loading', 'Error', 'Success'].map((state) => (
                    <p key={state} className="text-xs text-muted-foreground">
                        {state}: not applicable to route links
                    </p>
                ))}
            </div>
        </SidebarProvider>
    );
}
