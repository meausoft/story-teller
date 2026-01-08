import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import '@/app/story-content.css';
import DOMPurify from 'isomorphic-dompurify';

export default async function ReadStoryPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;

    const story = await prisma.story.findUnique({
        where: { id: parseInt(id) }
    });

    if (!story) {
        notFound();
    }

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '3rem 1.5rem', minHeight: '100vh' }}>
            <Link
                href="/"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '3rem',
                    fontSize: '0.9rem'
                }}
            >
                ← Back to Home
            </Link>

            <article>
                <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <div style={{ marginBottom: '1rem' }}>
                        <span style={{
                            background: 'var(--bg-tertiary)',
                            color: 'var(--primary)',
                            padding: '0.5rem 1rem',
                            borderRadius: '2rem',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            {story.genre}
                        </span>
                    </div>

                    <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
                        {story.title}
                    </h1>

                    <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                        By <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{story.author}</span>
                        <span style={{ margin: '0 0.5rem' }}>•</span>
                        {new Date(story.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </header>

                <div
                    style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.25rem',
                        lineHeight: '1.8',
                        color: 'var(--text-primary)',
                    }}
                    className="story-content"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(story.content) }}
                />
            </article>

            <hr style={{ margin: '4rem 0', borderColor: 'var(--border-light)' }} />

            <div style={{ textAlign: 'center' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Enjoyed this story?</h3>
                <Link href="/" className="btn btn-secondary">
                    Read More Stories
                </Link>
            </div>
        </div>
    );
}
