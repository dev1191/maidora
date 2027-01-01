import { Form } from '@inertiajs/react';
import { FileText, Save } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppEditor } from '@/components/app-editor';
import { AppInput } from '@/components/app-input';
import {
    AppLocaleTabs,
    type TranslatableValue,
} from '@/components/app-locale-tabs';
import { Badge } from '@/components/ui/badge';
import type { SupportedLocale } from '@/i18n';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { update as updatePage } from '@/routes/admin/content/pages';

export type CmsPageItem = {
    id: number;
    slug: string;
    title: string;
    title_translations?: Record<string, string>;
    meta_description: string | null;
    content: string;
    content_translations?: Record<string, string>;
    is_published: boolean;
    updated_at: string | null;
};

type CmsPagesPartialProps = {
    pages: CmsPageItem[];
};

export function CmsPagesPartial({ pages }: CmsPagesPartialProps) {
    const [selectedPageId, setSelectedPageId] = useState<number | null>(
        pages[0]?.id ?? null,
    );

    const activePage =
        pages.find((page) => page.id === selectedPageId) ?? pages[0] ?? null;

    if (!activePage) {
        return (
            <Card>
                <CardContent className="py-12 text-center text-sm text-muted-foreground">
                    No legal pages configured yet.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="grid items-start gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-4">
                <CardHeader>
                    <CardTitle>Legal Pages</CardTitle>
                    <CardDescription>
                        Select a page to edit its copy and publication state.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {pages.map((page) => {
                        const isSelected = page.id === activePage.id;

                        return (
                            <button
                                key={page.id}
                                type="button"
                                onClick={() => setSelectedPageId(page.id)}
                                className={`flex w-full cursor-pointer items-start justify-between gap-3 py-3 text-left transition-[color,background-color,transform] first:pt-1 last:pb-1 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
                                    isSelected
                                        ? 'rounded-[10px] bg-secondary/70 px-3'
                                        : 'hover:bg-secondary/40 hover:px-3'
                                }`}
                            >
                                <div className="min-w-0 space-y-1">
                                    <div className="flex items-center gap-2">
                                        <FileText className="size-4 shrink-0 text-muted-foreground" />
                                        <span className="truncate font-medium text-foreground">
                                            {page.title}
                                        </span>
                                    </div>
                                    <p className="font-mono text-xs text-muted-foreground">
                                        /{page.slug}
                                    </p>
                                </div>
                                <Badge
                                    variant={
                                        page.is_published
                                            ? 'secondary'
                                            : 'outline'
                                    }
                                    className="shrink-0"
                                >
                                    {page.is_published ? 'Published' : 'Draft'}
                                </Badge>
                            </button>
                        );
                    })}
                </CardContent>
            </Card>

            <div className="lg:col-span-8">
                <CmsPageEditor key={activePage.id} page={activePage} />
            </div>
        </div>
    );
}

function CmsPageEditor({ page }: { page: CmsPageItem }) {
    const [published, setPublished] = useState(page.is_published);
    const [activeLocale, setActiveLocale] = useState<SupportedLocale>('en');
    const [title, setTitle] = useState<TranslatableValue>({
        en: page.title_translations?.en ?? page.title ?? '',
        hi: page.title_translations?.hi ?? '',
    });
    const [content, setContent] = useState<TranslatableValue>({
        en: page.content_translations?.en ?? page.content ?? '',
        hi: page.content_translations?.hi ?? '',
    });

    return (
        <Card>
            <CardHeader className="border-b border-border pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-1">
                        <CardTitle>{page.title}</CardTitle>
                        {page.updated_at && (
                            <CardDescription className="tabular-nums">
                                Last updated {page.updated_at}
                            </CardDescription>
                        )}
                    </div>
                    <Badge variant="outline" className="font-mono">
                        /{page.slug}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="pt-5">
                <Form
                    {...updatePage.form(page.id)}
                    options={{ preserveScroll: true }}
                    className="space-y-4"
                >
                    {({ processing, errors }) => (
                        <>
                            <input
                                type="hidden"
                                name="is_published"
                                value={published ? '1' : '0'}
                            />
                            <input
                                type="hidden"
                                name="title[en]"
                                value={title.en}
                            />
                            <input
                                type="hidden"
                                name="title[hi]"
                                value={title.hi ?? ''}
                            />
                            <input
                                type="hidden"
                                name="content[en]"
                                value={content.en}
                            />
                            <input
                                type="hidden"
                                name="content[hi]"
                                value={content.hi ?? ''}
                            />

                            <AppLocaleTabs
                                value={activeLocale}
                                onChange={setActiveLocale}
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <AppInput
                                    id={`title-${page.id}`}
                                    label={`Title (${activeLocale.toUpperCase()})`}
                                    value={title[activeLocale] ?? ''}
                                    onChange={(e) =>
                                        setTitle((prev) => ({
                                            ...prev,
                                            [activeLocale]: e.target.value,
                                        }))
                                    }
                                    error={
                                        errors[`title.${activeLocale}`] ??
                                        errors['title.en'] ??
                                        errors.title
                                    }
                                    required={activeLocale === 'en'}
                                />

                                <AppInput
                                    id={`meta-${page.id}`}
                                    name="meta_description"
                                    label="Meta Description"
                                    defaultValue={page.meta_description ?? ''}
                                />
                            </div>

                            <AppEditor
                                key={`${page.id}-${activeLocale}`}
                                label={`Content (${activeLocale.toUpperCase()})`}
                                value={content[activeLocale] ?? ''}
                                onChange={(val) =>
                                    setContent((prev) => ({
                                        ...prev,
                                        [activeLocale]: val,
                                    }))
                                }
                                error={
                                    errors[`content.${activeLocale}`] ??
                                    errors['content.en'] ??
                                    errors.content
                                }
                            />

                            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id={`pub-${page.id}`}
                                        checked={published}
                                        onCheckedChange={(v) =>
                                            setPublished(v === true)
                                        }
                                    />
                                    <Label htmlFor={`pub-${page.id}`}>
                                        Published
                                    </Label>
                                </div>
                                <AppButton
                                    type="submit"
                                    loading={processing}
                                    icon={<Save />}
                                >
                                    Save Page
                                </AppButton>
                            </div>
                        </>
                    )}
                </Form>
            </CardContent>
        </Card>
    );
}
