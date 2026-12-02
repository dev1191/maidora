import type { Auth } from '@/types/auth';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            tagline: string;
            appLinks?: {
                android_url: string | null;
                ios_url: string | null;
            };
            appearance?: {
                primary_color: string;
                secondary_color: string;
                radius: string;
                theme: 'light' | 'dark' | 'system';
            };
            auth: Auth;
            flash: {
                success?: string | null;
                error?: string | null;
            };
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
