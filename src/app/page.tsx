'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import GenreFilter from './components/GenreFilter';
import StoryCard from './components/StoryCard';

import HeroSection from './components/HeroSection';

interface Story {
  id: number;
  title: string;
  author: string;
  content: string;
  genre: string;
  createdAt: string;
  thumbnailUrl?: string | null;
  published: boolean;
}

export default function Home() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [genre, setGenre] = useState('All');

  useEffect(() => {
    fetchStories();
  }, [genre]);

  const fetchStories = async () => {
    setLoading(true);
    try {
      const url = genre === 'All' ? '/api/stories' : `/api/stories?genre=${genre}`;
      const res = await fetch(url);
      const data = await res.json();
      // Filter published only (in a real app, API should do this)
      setStories((data as Story[]).filter(s => s.published));
    } catch (error) {
      console.error('Failed to fetch stories:', error);
    } finally {
      setLoading(false);
    }
  };

  const featuredStory = stories.length > 0 ? stories[0] : null;
  const trendingStories = stories.length > 0 ? stories.slice(1, 3) : [];
  const latestStories = stories.length > 0 ? stories.slice(3) : [];

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', minHeight: '100vh', maxWidth: '1400px' }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        padding: '1.5rem 0',
        borderBottom: '1px solid var(--border-light)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1 className="display-font" style={{ marginBottom: 0, fontSize: '2rem', letterSpacing: '-0.03em' }}>
            Story Teller
          </h1>
          <nav style={{ display: 'flex', gap: '1rem', marginLeft: '2rem' }}>
            <Link href="/" style={{ fontSize: '0.95rem', fontWeight: 500 }}>Home</Link>
            <Link href="/dashboard" style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Authors</Link>
          </nav>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/dashboard" className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>
            Dashboard
          </Link>
          <Link href="/write" className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
            Submit Story
          </Link>
        </div>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '10rem', color: 'var(--text-tertiary)' }}>Loading...</div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
            <GenreFilter currentGenre={genre} onGenreChange={setGenre} />
          </div>

          {genre === 'All' && featuredStory && (
            <HeroSection story={featuredStory} />
          )}

          {/* Sub-Hero / Trending Section */}
          {genre === 'All' && trendingStories.length > 0 && (
            <div style={{ marginBottom: '5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <h2 className="display-font" style={{ margin: 0, fontSize: '2rem' }}>Trending Now</h2>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '3rem'
              }}>
                {trendingStories.map(story => (
                  <StoryCard key={story.id} story={story} />
                ))}
              </div>
            </div>
          )}

          {/* Latest Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <h2 className="display-font" style={{ margin: 0, fontSize: '2rem' }}>
                {genre === 'All' ? 'Latest Stories' : `${genre} Stories`}
              </h2>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '3rem 2rem'
            }}>
              {(genre === 'All' ? latestStories : stories).map(story => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>

            {stories.length === 0 && (
              <div style={{ textAlign: 'center', padding: '6rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)' }}>
                <h3 className="display-font">No stories found</h3>
                <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Be the first to write a story!</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
