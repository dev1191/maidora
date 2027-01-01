import { BookOpen, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import { PAY_MODEL_GUIDES } from './compensation-types';

const CARD_STYLES: Record<string, string> = {
    hourly: 'border-blue-200/70 bg-blue-50/60 dark:border-blue-900/60 dark:bg-blue-950/20',
    per_shift:
        'border-amber-200/70 bg-amber-50/60 dark:border-amber-900/60 dark:bg-amber-950/20',
    per_booking:
        'border-violet-200/70 bg-violet-50/60 dark:border-violet-900/60 dark:bg-violet-950/20',
    hybrid: 'border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/20',
};

export function PayModelGuide() {
    const { t } = useTranslation('admin');
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <BookOpen className="size-4 text-muted-foreground" />
                    {t('compensation_plans.pay_model_guide.title')}
                </CardTitle>
                <CardDescription>
                    {t('compensation_plans.pay_model_guide.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                    {PAY_MODEL_GUIDES.map((guide) => (
                        <div
                            key={guide.key}
                            className={`flex flex-col gap-2 rounded-lg border p-3.5 ${CARD_STYLES[guide.key] ?? 'border-border bg-card'}`}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-foreground">
                                    {t(
                                        `compensation_plans.pay_model_guide.${guide.key}.title`,
                                    )}
                                </span>
                                <Badge
                                    variant={
                                        guide.key === 'hybrid'
                                            ? 'default'
                                            : 'secondary'
                                    }
                                    className="text-[10px]"
                                >
                                    {t(
                                        `compensation_plans.pay_model_guide.${guide.key}.badge`,
                                    )}
                                </Badge>
                            </div>
                            <div className="space-y-1.5 text-xs">
                                <p className="text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                        {t(
                                            'compensation_plans.pay_model_guide.when_label',
                                        )}
                                    </span>{' '}
                                    {t(
                                        `compensation_plans.pay_model_guide.${guide.key}.when`,
                                    )}
                                </p>
                                <p className="rounded border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground">
                                    {t(
                                        `compensation_plans.pay_model_guide.${guide.key}.formula`,
                                    )}
                                </p>
                                <p className="text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                        {t(
                                            'compensation_plans.pay_model_guide.example_label',
                                        )}
                                    </span>{' '}
                                    {t(
                                        `compensation_plans.pay_model_guide.${guide.key}.example`,
                                    )}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <Alert className="border-sky-200/70 bg-sky-50/60 dark:border-sky-900/60 dark:bg-sky-950/20">
                    <Info className="size-4" />
                    <AlertTitle>
                        {t('compensation_plans.pay_model_guide.alert_title')}
                    </AlertTitle>
                    <AlertDescription className="block">
                        {t('compensation_plans.pay_model_guide.amounts_note')}{' '}
                        {t(
                            'compensation_plans.pay_model_guide.idempotent_note',
                        )}
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );
}
