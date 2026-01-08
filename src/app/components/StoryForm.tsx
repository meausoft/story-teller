'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import RichTextEditor from './RichTextEditor';

const GENRES = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Fantasy', 'Mystery', 'Horror', 'Romance', 'Thriller'];

interface StoryFormProps {
    initialData?: {
        title: string;
        author: string;
        genre: string;
        content: string;
        thumbnailUrl?: string | null;
    };
    onSubmit: (data: any) => Promise<void>;
    isEditing?: boolean;
}

export default function StoryForm({ initialData, onSubmit, isEditing = false }: StoryFormProps) {
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        author: initialData?.author || '',
        genre: initialData?.genre || 'Fiction',
        content: initialData?.content || '',
        thumbnailUrl: initialData?.thumbnailUrl || '',
    });
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        await onSubmit(formData);
        setSubmitting(false);
    };

    const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length) {
            const file = e.target.files[0];
            const data = new FormData();
            data.append('file', file);

            try {
                const res = await fetch('/api/upload', { method: 'POST', body: data });
                if (res.ok) {
                    const { url } = await res.json();
                    setFormData({ ...formData, thumbnailUrl: url });
                }
            } catch (error) {
                alert('Thumbnail upload failed');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Title</label>
                <input
                    required
                    type="text"
                    placeholder="Enter your story title..."
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border)',
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '1.2rem',
                        fontWeight: '600'
                    }}
                />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Cover Image</label>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {formData.thumbnailUrl && (
                        <img src={formData.thumbnailUrl} alt="Cover" style={{ width: '100px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleThumbnailUpload}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Author Name</label>
                    <input
                        type="text"
                        placeholder="Anonymous"
                        value={formData.author}
                        onChange={e => setFormData({ ...formData, author: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Genre</label>
                    <select
                        value={formData.genre}
                        onChange={e => setFormData({ ...formData, genre: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)'
                        }}
                    >
                        {GENRES.map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Story Content</label>
                <RichTextEditor
                    content={formData.content}
                    onChange={(html) => setFormData({ ...formData, content: html })}
                />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                    style={{ paddingLeft: '2rem', paddingRight: '2rem' }}
                >
                    {submitting ? 'Saving...' : (isEditing ? 'Update Story' : 'Publish Story')}
                </button>
            </div>
        </form>
    );
}
