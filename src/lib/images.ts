const GENRE_IMAGES: Record<string, string[]> = {
    'Fiction': [
        'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80'
    ],
    'Sci-Fi': [
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1446776811953-ad01a91e0665?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80'
    ],
    'Mystery': [
        'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1473186505569-9c61870c11f9?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&w=800&q=80'
    ],
    'Romance': [
        'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80'
    ],
    'Horror': [
        'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1481018085669-2bc6e4f00eed?auto=format&fit=crop&w=800&q=80'
    ],
    'Fantasy': [
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&w=800&q=80'
    ],
    'Thriller': [
        'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=800&q=80'
    ],
    'Non-Fiction': [
        'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80'
    ],
    'Default': [
        'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=800&q=80'
    ]
};

export function getStoryImage(story: { id: number, genre: string, thumbnailUrl?: string | null }) {
    if (story.thumbnailUrl) return story.thumbnailUrl;

    const genreImages = GENRE_IMAGES[story.genre] || GENRE_IMAGES['Default'];
    // Deterministic selection based on ID
    const index = story.id % genreImages.length;
    return genreImages[index];
}
