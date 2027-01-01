import { Form, router } from '@inertiajs/react';
import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import {
    AppLocaleTabs,
    type TranslatableValue,
} from '@/components/app-locale-tabs';
import InputError from '@/components/input-error';
import type { SupportedLocale } from '@/i18n';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
    destroy as destroyFaq,
    store as storeFaq,
    update as updateFaq,
} from '@/routes/admin/content/faqs';

export type FaqItem = {
    id: number;
    category: string | null;
    question: string;
    question_translations?: Record<string, string>;
    answer: string;
    answer_translations?: Record<string, string>;
    sort_order: number;
    is_published: boolean;
};

type FaqManagerPartialProps = {
    faqs: FaqItem[];
};

export function FaqManagerPartial({ faqs }: FaqManagerPartialProps) {
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [editingFaqId, setEditingFaqId] = useState<number | null>(null);
    const [published, setPublished] = useState<boolean>(true);
    const [activeLocale, setActiveLocale] = useState<SupportedLocale>('en');
    const [question, setQuestion] = useState<TranslatableValue>({
        en: '',
        hi: '',
    });
    const [answer, setAnswer] = useState<TranslatableValue>({
        en: '',
        hi: '',
    });

    const editingFaq = useMemo(
        () => faqs.find((faq) => faq.id === editingFaqId) ?? null,
        [faqs, editingFaqId],
    );

    const categories = useMemo(() => {
        const unique = new Set<string>();
        for (const faq of faqs) {
            if (faq.category) {
                unique.add(faq.category);
            }
        }
        return Array.from(unique).sort((a, b) => a.localeCompare(b));
    }, [faqs]);

    const filteredFaqs = useMemo(() => {
        if (activeCategory === 'all') {
            return faqs;
        }
        return faqs.filter((faq) => faq.category === activeCategory);
    }, [faqs, activeCategory]);

    function startEdit(faq: FaqItem) {
        setEditingFaqId(faq.id);
        setPublished(faq.is_published);
        setActiveLocale('en');
        setQuestion({
            en: faq.question_translations?.en ?? faq.question ?? '',
            hi: faq.question_translations?.hi ?? '',
        });
        setAnswer({
            en: faq.answer_translations?.en ?? faq.answer ?? '',
            hi: faq.answer_translations?.hi ?? '',
        });
    }

    function cancelEdit() {
        setEditingFaqId(null);
        setPublished(true);
        setActiveLocale('en');
        setQuestion({ en: '', hi: '' });
        setAnswer({ en: '', hi: '' });
    }

    return (
        <div className="grid items-start gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-4">
                <CardHeader>
                    <CardTitle>{editingFaq ? 'Edit FAQ' : 'Add FAQ'}</CardTitle>
                    <CardDescription>
                        {editingFaq
                            ? 'Update the question, answer, category, or publication status.'
                            : 'Published FAQs appear on the public FAQ page.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form
                        key={editingFaq?.id ?? 'create'}
                        {...(editingFaq
                            ? updateFaq.form(editingFaq.id)
                            : storeFaq.form())}
                        options={{ preserveScroll: true }}
                        resetOnSuccess={!editingFaq}
                        onSuccess={() => cancelEdit()}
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
                                    name="question[en]"
                                    value={question.en}
                                />
                                <input
                                    type="hidden"
                                    name="question[hi]"
                                    value={question.hi ?? ''}
                                />
                                <input
                                    type="hidden"
                                    name="answer[en]"
                                    value={answer.en}
                                />
                                <input
                                    type="hidden"
                                    name="answer[hi]"
                                    value={answer.hi ?? ''}
                                />

                                <AppLocaleTabs
                                    value={activeLocale}
                                    onChange={setActiveLocale}
                                />

                                <AppInput
                                    id="category"
                                    name="category"
                                    label="Category"
                                    placeholder="Booking"
                                    defaultValue={editingFaq?.category ?? ''}
                                    error={errors.category}
                                />

                                <AppInput
                                    id="question"
                                    label={`Question (${activeLocale.toUpperCase()})`}
                                    value={question[activeLocale] ?? ''}
                                    onChange={(e) =>
                                        setQuestion((prev) => ({
                                            ...prev,
                                            [activeLocale]: e.target.value,
                                        }))
                                    }
                                    error={
                                        errors[`question.${activeLocale}`] ??
                                        errors['question.en'] ??
                                        errors.question
                                    }
                                    required={activeLocale === 'en'}
                                />

                                <div className="grid gap-2">
                                    <Label htmlFor="answer">
                                        {`Answer (${activeLocale.toUpperCase()})`}
                                    </Label>
                                    <textarea
                                        id="answer"
                                        rows={4}
                                        value={answer[activeLocale] ?? ''}
                                        onChange={(e) =>
                                            setAnswer((prev) => ({
                                                ...prev,
                                                [activeLocale]: e.target.value,
                                            }))
                                        }
                                        required={activeLocale === 'en'}
                                        className="flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,border-color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                                    />
                                    <InputError
                                        message={
                                            errors[`answer.${activeLocale}`] ??
                                            errors['answer.en'] ??
                                            errors.answer
                                        }
                                    />
                                </div>

                                <AppInput
                                    id="sort_order"
                                    name="sort_order"
                                    type="number"
                                    label="Sort Order"
                                    defaultValue={
                                        editingFaq?.sort_order ??
                                        faqs.length + 1
                                    }
                                    error={errors.sort_order}
                                />

                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="faq-is-published"
                                        checked={published}
                                        onCheckedChange={(v) =>
                                            setPublished(v === true)
                                        }
                                    />
                                    <Label htmlFor="faq-is-published">
                                        Published
                                    </Label>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <AppButton
                                        type="submit"
                                        loading={processing}
                                        icon={editingFaq ? <Save /> : <Plus />}
                                        className="w-full"
                                    >
                                        {editingFaq
                                            ? 'Save FAQ Changes'
                                            : 'Add FAQ'}
                                    </AppButton>
                                    {editingFaq && (
                                        <AppButton
                                            type="button"
                                            variant="destructive"
                                            onClick={cancelEdit}
                                            className="w-full"
                                        >
                                            Cancel Editing
                                        </AppButton>
                                    )}
                                </div>
                            </>
                        )}
                    </Form>
                </CardContent>
            </Card>

            <Card className="lg:col-span-8">
                <CardHeader className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <CardTitle>Existing FAQs</CardTitle>
                        <CardDescription className="tabular-nums">
                            {filteredFaqs.length} of {faqs.length} items shown
                        </CardDescription>
                    </div>
                    {categories.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            <AppButton
                                type="button"
                                size="sm"
                                variant={
                                    activeCategory === 'all'
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => setActiveCategory('all')}
                                className="h-8"
                            >
                                All
                            </AppButton>
                            {categories.map((category) => (
                                <AppButton
                                    key={category}
                                    type="button"
                                    size="sm"
                                    variant={
                                        activeCategory === category
                                            ? 'default'
                                            : 'outline'
                                    }
                                    onClick={() => setActiveCategory(category)}
                                    className="h-8"
                                >
                                    {category}
                                </AppButton>
                            ))}
                        </div>
                    )}
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {filteredFaqs.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No FAQs found.
                        </div>
                    ) : (
                        filteredFaqs.map((faq) => {
                            const isEditing = editingFaq?.id === faq.id;

                            return (
                                <div
                                    key={faq.id}
                                    className={`flex items-start justify-between gap-4 py-4 first:pt-2 last:pb-0 ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="min-w-0 space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                                #{faq.sort_order}
                                            </span>
                                            {faq.category && (
                                                <Badge variant="outline">
                                                    {faq.category}
                                                </Badge>
                                            )}
                                            <Badge
                                                variant={
                                                    faq.is_published
                                                        ? 'secondary'
                                                        : 'outline'
                                                }
                                            >
                                                {faq.is_published
                                                    ? 'Published'
                                                    : 'Draft'}
                                            </Badge>
                                        </div>
                                        <p className="font-medium text-foreground">
                                            {faq.question}
                                        </p>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {faq.answer}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1">
                                        <AppButton
                                            type="button"
                                            variant={
                                                isEditing ? 'default' : 'ghost'
                                            }
                                            size="icon"
                                            onClick={() => startEdit(faq)}
                                            aria-label="Edit FAQ"
                                        >
                                            <Pencil className="size-4" />
                                        </AppButton>
                                        <AppAlertDialog
                                            title="Delete FAQ?"
                                            description={`Are you sure you want to delete "${faq.question}"? This action cannot be undone.`}
                                            onConfirm={() => {
                                                if (isEditing) {
                                                    cancelEdit();
                                                }
                                                router.delete(
                                                    destroyFaq.url(faq.id),
                                                    {
                                                        preserveScroll: true,
                                                    },
                                                );
                                            }}
                                            trigger={
                                                <AppButton
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label="Delete FAQ"
                                                    className="text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20"
                                                >
                                                    <Trash2 className="size-4" />
                                                </AppButton>
                                            }
                                        />
                                    </div>
                                </div>
                            );
                        })
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
