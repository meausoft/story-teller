'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import StoryForm from '../components/StoryForm';

export default function WritePage() {
    const router = useRouter();

    const handleSubmit = async (data: any) => {
        try {
            const res = await fetch('/api/stories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                router.push('/');
                router.refresh();
            } else {
                alert('Failed to publish story');
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '2rem 1.5rem' }}>
            <Link
                href="/"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '2rem',
                    fontSize: '0.9rem'
                }}
            >
                ← Back to Home
            </Link>

            <div className="card">
                <h1 style={{ marginBottom: '2rem' }}>Write a Story</h1>
                <StoryForm onSubmit={handleSubmit} />
            </div>
        </div>
    );
}
