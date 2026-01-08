'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';
import { useCallback } from 'react';

interface EditorProps {
    content: string;
    onChange: (content: string) => void;
}

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) {
        return null;
    }

    const addImage = useCallback(() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = async () => {
            if (input.files?.length) {
                const file = input.files[0];
                const formData = new FormData();
                formData.append('file', file);

                try {
                    const res = await fetch('/api/upload', {
                        method: 'POST',
                        body: formData,
                    });

                    if (res.ok) {
                        const { url } = await res.json();
                        editor.chain().focus().setImage({ src: url }).run();
                    } else {
                        alert('Image upload failed');
                    }
                } catch (err) {
                    console.error(err);
                    alert('Upload failed');
                }
            }
        };
        input.click();
    }, [editor]);

    return (
        <div style={{
            borderBottom: '1px solid var(--border)',
            padding: '0.5rem',
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            background: 'var(--bg-tertiary)',
            borderTopLeftRadius: 'var(--radius-md)',
            borderTopRightRadius: 'var(--radius-md)',
        }}>
            <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                disabled={!editor.can().chain().focus().toggleBold().run()}
                style={{ fontWeight: editor.isActive('bold') ? 'bold' : 'normal', padding: '0.25rem 0.5rem' }}
                type="button"
            >
                B
            </button>
            <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                disabled={!editor.can().chain().focus().toggleItalic().run()}
                style={{ fontStyle: editor.isActive('italic') ? 'italic' : 'normal', padding: '0.25rem 0.5rem' }}
                type="button"
            >
                I
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                style={{ fontWeight: editor.isActive('heading', { level: 2 }) ? 'bold' : 'normal', padding: '0.25rem 0.5rem' }}
                type="button"
            >
                H2
            </button>
            <button
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                style={{ padding: '0.25rem 0.5rem', color: editor.isActive('blockquote') ? 'var(--primary)' : 'inherit' }}
                type="button"
            >
                ""
            </button>
            <button
                onClick={addImage}
                style={{ padding: '0.25rem 0.5rem' }}
                type="button"
            >
                📷 Img
            </button>
        </div>
    );
};

export default function RichTextEditor({ content, onChange }: EditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            ImageExtension,
        ],
        content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                style: 'padding: 1rem; min-height: 300px; outline: none;',
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none'
            },
        },
        immediatelyRender: false,
    });

    return (
        <div style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-secondary)',
        }}>
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}
