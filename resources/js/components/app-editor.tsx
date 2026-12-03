import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
    Bold,
    Heading1,
    Heading2,
    Heading3,
    Heading4,
    Italic,
    Link2,
    List,
    ListOrdered,
    Quote,
    Redo2,
    Strikethrough,
    Undo2,
} from "lucide-react";
import { useEffect } from "react";
import InputError from "@/components/input-error";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type AppEditorProps = {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    disabled?: boolean;
    className?: string;
};

type ToolbarButtonProps = {
    active?: boolean;
    disabled?: boolean;
    onClick: () => void;
    title: string;
    children: React.ReactNode;
};

function ToolbarButton({
    active = false,
    disabled = false,
    onClick,
    title,
    children,
}: ToolbarButtonProps) {
    return (
        <button
            type="button"
            title={title}
            disabled={disabled}
            onClick={onClick}
            className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
                active &&
                    "bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100",
            )}
        >
            {children}
        </button>
    );
}

export function AppEditor({
    label,
    value,
    onChange,
    error,
    disabled = false,
    className,
}: AppEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                link: false,
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: "text-brand-600 underline",
                },
            }),
            Image,
        ],
        content: value,
        editable: !disabled,
        editorProps: {
            attributes: {
                class: "prose prose-sm dark:prose-invert max-w-none min-h-[160px] px-3 py-2.5 focus:outline-none",
            },
        },
        onUpdate: ({ editor: currentEditor }) => {
            onChange(currentEditor.getHTML());
        },
    });

    useEffect(() => {
        if (!editor) {
            return;
        }

        editor.setEditable(!disabled);
    }, [disabled, editor]);

    useEffect(() => {
        if (!editor) {
            return;
        }

        if (value !== editor.getHTML()) {
            editor.commands.setContent(value || "", { emitUpdate: false });
        }
    }, [editor, value]);

    function setLink() {
        if (!editor) {
            return;
        }

        const previousUrl = editor.getAttributes("link").href as
            | string
            | undefined;
        const url = window.prompt("Enter URL", previousUrl ?? "https://");

        if (url === null) {
            return;
        }

        if (url === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        editor
            .chain()
            .focus()
            .extendMarkRange("link")
            .setLink({ href: url })
            .run();
    }

    return (
        <div className={cn("grid gap-2", className)}>
            {label && <Label>{label}</Label>}

            <div
                className={cn(
                    "overflow-hidden rounded-[10px] border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
                    error && "border-red-500",
                    disabled && "opacity-60",
                )}
            >
                <div className="flex flex-wrap items-center gap-0.5 border-b border-neutral-200 bg-neutral-50 px-2 py-1.5 dark:border-neutral-800 dark:bg-neutral-900">
                    <ToolbarButton
                        title="Bold"
                        disabled={disabled || !editor}
                        active={editor?.isActive("bold")}
                        onClick={() =>
                            editor?.chain().focus().toggleBold().run()
                        }
                    >
                        <Bold className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Italic"
                        disabled={disabled || !editor}
                        active={editor?.isActive("italic")}
                        onClick={() =>
                            editor?.chain().focus().toggleItalic().run()
                        }
                    >
                        <Italic className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Strikethrough"
                        disabled={disabled || !editor}
                        active={editor?.isActive("strike")}
                        onClick={() =>
                            editor?.chain().focus().toggleStrike().run()
                        }
                    >
                        <Strikethrough className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Heading 1"
                        disabled={disabled || !editor}
                        active={editor?.isActive("heading", { level: 1 })}
                        onClick={() =>
                            editor
                                ?.chain()
                                .focus()
                                .toggleHeading({ level: 1 })
                                .run()
                        }
                    >
                        <Heading1 className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Heading 2"
                        disabled={disabled || !editor}
                        active={editor?.isActive("heading", { level: 2 })}
                        onClick={() =>
                            editor
                                ?.chain()
                                .focus()
                                .toggleHeading({ level: 2 })
                                .run()
                        }
                    >
                        <Heading2 className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Heading 3"
                        disabled={disabled || !editor}
                        active={editor?.isActive("heading", { level: 3 })}
                        onClick={() =>
                            editor
                                ?.chain()
                                .focus()
                                .toggleHeading({ level: 3 })
                                .run()
                        }
                    >
                        <Heading3 className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Heading 4"
                        disabled={disabled || !editor}
                        active={editor?.isActive("heading", { level: 4 })}
                        onClick={() =>
                            editor
                                ?.chain()
                                .focus()
                                .toggleHeading({ level: 4 })
                                .run()
                        }
                    >
                        <Heading4 className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Bullet List"
                        disabled={disabled || !editor}
                        active={editor?.isActive("bulletList")}
                        onClick={() =>
                            editor?.chain().focus().toggleBulletList().run()
                        }
                    >
                        <List className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Ordered List"
                        disabled={disabled || !editor}
                        active={editor?.isActive("orderedList")}
                        onClick={() =>
                            editor?.chain().focus().toggleOrderedList().run()
                        }
                    >
                        <ListOrdered className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Quote"
                        disabled={disabled || !editor}
                        active={editor?.isActive("blockquote")}
                        onClick={() =>
                            editor?.chain().focus().toggleBlockquote().run()
                        }
                    >
                        <Quote className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Link"
                        disabled={disabled || !editor}
                        active={editor?.isActive("link")}
                        onClick={setLink}
                    >
                        <Link2 className="h-4 w-4" />
                    </ToolbarButton>

                    <div className="mx-1 h-5 w-px bg-neutral-200 dark:bg-neutral-800" />

                    <ToolbarButton
                        title="Undo"
                        disabled={disabled || !editor?.can().undo()}
                        onClick={() => editor?.chain().focus().undo().run()}
                    >
                        <Undo2 className="h-4 w-4" />
                    </ToolbarButton>
                    <ToolbarButton
                        title="Redo"
                        disabled={disabled || !editor?.can().redo()}
                        onClick={() => editor?.chain().focus().redo().run()}
                    >
                        <Redo2 className="h-4 w-4" />
                    </ToolbarButton>
                </div>

                <EditorContent editor={editor} />
            </div>

            <InputError message={error} />
        </div>
    );
}
