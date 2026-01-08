'use client';

import Link from 'next/link';
import { getStoryImage } from '@/lib/images';

interface Story {
    id: number;
    title: string;
    author: string;
    thumbnailUrl?: string | null;
    genre: string;
    content: string;
}

export default function HeroSection({ story }: { story: Story }) {
    if (!story) return null;

    const imageUrl = getStoryImage(story);

    return (
        <div className="animate-fade-in" style={{
            position: 'relative',
            height: '600px',
            width: '100%',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            marginBottom: '5rem',
            display: 'flex',
            alignItems: 'flex-end',
            color: 'white',
            boxShadow: 'var(--shadow-xl)'
        }}>
            {/* Background Image / Gradient */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `url(${imageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.6)',
                zIndex: 0,
                transition: 'transform 10s ease',
            }} />

            {/* Overlay Gradient for Text Readability */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                zIndex: 1
            }} />

            <div style={{ position: 'relative', zIndex: 2, padding: '4rem', maxWidth: '900px', width: '100%' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <span style={{
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '2rem',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        Featured
                    </span>
                    <span style={{
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(4px)',
                        padding: '0.5rem 1rem',
                        borderRadius: '2rem',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        {story.genre}
                    </span>
                </div>

                <h1 className="display-font" style={{
                    fontSize: '4rem',
                    marginBottom: '1.5rem',
                    lineHeight: 1.1,
                    textShadow: '0 4px 8px rgba(0,0,0,0.5)'
                }}>
                    {story.title}
                </h1>

                <p style={{
                    fontSize: '1.4rem',
                    marginBottom: '2.5rem',
                    opacity: 0.95,
                    maxWidth: '700px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    lineHeight: 1.6,
                    fontWeight: 300
                }}>
                    {story.content.replace(/<[^>]+>/g, '').substring(0, 250)}...
                </p>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Link href={`/story/${story.id}`} className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem', boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)' }}>
                        Read Story
                    </Link>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.9rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Written By</span>
                        <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{story.author}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
