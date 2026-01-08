import Link from 'next/link';
import { getStoryImage } from '@/lib/images';


interface Story {
    id: number;
    title: string;
    author: string;
    genre: string;
    content: string;
    createdAt: string;
    thumbnailUrl?: string | null;
    published: boolean;
}

export default function StoryCard({ story }: { story: Story }) {
    // Strip HTML tags for preview and then truncate
    const textContent = story.content.replace(/<[^>]+>/g, '');
    const preview = textContent.substring(0, 100) + '...';
    const imageUrl = getStoryImage(story);

    return (
        <Link href={`/story/${story.id}`} className="card" style={{
            display: 'flex',
            flexDirection: 'column',
            textDecoration: 'none',
            color: 'inherit',
            height: '100%',
            padding: 0,
            overflow: 'hidden',
            border: 'none',
            boxShadow: 'none', // Reset default card shadow
            background: 'transparent' // Reset bg
        }}>
            <div style={{
                height: '300px', // Taller images for magazine feel
                width: '100%',
                position: 'relative',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                marginBottom: '1rem',
                boxShadow: 'var(--shadow-md)'
            }}>
                <img
                    src={imageUrl}
                    alt={story.title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                    }}
                    className="hover:scale-105" // Note: Vanilla CSS scaling needs class or inline style
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        fontWeight: 'bold',
                        color: 'var(--primary)',
                        letterSpacing: '0.05em'
                    }}>
                        {story.genre}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
                        {new Date(story.createdAt).toLocaleDateString()}
                    </span>
                </div>

                <h3 className="display-font" style={{ marginBottom: '0.5rem', color: 'var(--text-primary)', fontSize: '1.4rem' }}>{story.title}</h3>

                <div style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    marginBottom: '1rem',
                    flex: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                }}>
                    {preview}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto' }}>
                    <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: 'var(--bg-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem'
                    }}>
                        {story.author[0].toUpperCase()}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {story.author}
                    </span>
                </div>
            </div>
        </Link>
    );
}
