'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import StoryForm from '@/app/components/StoryForm';

export default function EditStoryPage() {
    const params = useParams(); // Client component params
    const router = useRouter();
    const [story, setStory] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params?.id) {
            fetchStory(params.id as string);
        }
    }, [params]);

    const fetchStory = async (id: string) => {
        try {
            const res = await fetch(`/api/stories/${id}`);
            if (res.ok) {
                const data = await res.json();
                setStory(data);
            } else {
                alert('Story not found');
                router.push('/dashboard');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (data: any) => {
        try {
            const res = await fetch(`/api/stories/${params?.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                router.push('/dashboard');
                router.refresh();
            } else {
                alert('Failed to update story');
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong');
        }
    };

    if (loading) return <div className="container" style={{ padding: '4rem' }}>Loading...</div>;
    if (!story) return null;

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '2rem 1.5rem' }}>
            <Link
                href="/dashboard"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '2rem',
                    fontSize: '0.9rem'
                }}
            >
                ← Back to Dashboard
            </Link>

            <div className="card">
                <h1 style={{ marginBottom: '2rem' }}>Edit Story</h1>
                <StoryForm
                    initialData={story}
                    onSubmit={handleSubmit}
                    isEditing={true}
                />
            </div>
        </div>
    );
}
