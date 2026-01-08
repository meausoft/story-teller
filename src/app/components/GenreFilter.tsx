'use client';

interface GenreFilterProps {
    currentGenre: string;
    onGenreChange: (genre: string) => void;
}

const GENRES = ['All', 'Fiction', 'Non-Fiction', 'Sci-Fi', 'Fantasy', 'Mystery', 'Horror', 'Romance', 'Thriller'];

export default function GenreFilter({ currentGenre, onGenreChange }: GenreFilterProps) {
    return (
        <div style={{
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            alignItems: 'center'
        }}>
            {GENRES.map((genre) => (
                <button
                    key={genre}
                    onClick={() => onGenreChange(genre)}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '2rem',
                        fontSize: '0.9rem',
                        whiteSpace: 'nowrap',
                        background: currentGenre === genre ? 'var(--primary)' : 'var(--bg-tertiary)',
                        color: currentGenre === genre ? 'white' : 'var(--text-secondary)',
                        fontWeight: currentGenre === genre ? '500' : '400',
                        transition: 'all 0.2s ease',
                    }}
                >
                    {genre}
                </button>
            ))}
        </div>
    );
}
