'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Story {
    id: number;
    title: string;
    author: string;
    published: boolean;
    createdAt: string;
}

export default function DashboardPage() {
    const [stories, setStories] = useState<Story[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStories();
    }, []);

    const fetchStories = async () => {
        try {
            const res = await fetch('/api/admin/stories');
            const data = await res.json();
            setStories(data);
        } catch (error) {
            console.error('Failed to fetch stories', error);
        } finally {
            setLoading(false);
        }
    };

    const deleteStory = async (id: number) => {
        if (!confirm('Are you sure you want to delete this story?')) return;
        try {
            await fetch(`/api/stories/${id}`, { method: 'DELETE' });
            setStories(stories.filter(s => s.id !== id));
        } catch (error) {
            alert('Failed to delete');
        }
    };

    const togglePublish = async (story: Story) => {
        try {
            const res = await fetch(`/api/stories/${story.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ published: !story.published }),
            });
            if (res.ok) {
                setStories(stories.map(s => s.id === story.id ? { ...s, published: !s.published } : s));
            }
        } catch (error) {
            alert('Failed to update status');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Story Dashboard</h1>
                <Link href="/" className="btn btn-secondary">Back to Home</Link>
            </header>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                        <thead>
                            <tr style={{ background: 'var(--bg-secondary)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', borderBottom: '2px solid var(--border)' }}>Title</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid var(--border)' }}>Author</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid var(--border)' }}>Status</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid var(--border)' }}>Created</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid var(--border)', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stories.map(story => (
                                <tr key={story.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <Link href={`/story/${story.id}`} style={{ fontWeight: 500 }}>{story.title}</Link>
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{story.author}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '1rem',
                                            fontSize: '0.85rem',
                                            background: story.published ? '#dafbf0' : '#fef3c7',
                                            color: story.published ? '#047857' : '#b45309'
                                        }}>
                                            {story.published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--text-tertiary)' }}>
                                        {new Date(story.createdAt).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                onClick={() => togglePublish(story)}
                                                className="btn btn-secondary"
                                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                            >
                                                {story.published ? 'Unpublish' : 'Publish'}
                                            </button>
                                            <Link
                                                href={`/story/${story.id}/edit`}
                                                className="btn btn-secondary"
                                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => deleteStory(story.id)}
                                                className="btn"
                                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: '#fee2e2', color: '#b91c1c' }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
