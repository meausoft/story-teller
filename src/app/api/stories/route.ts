import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const genre = searchParams.get('genre');

    try {
        const stories = await prisma.story.findMany({
            where: genre && genre !== 'All' ? { genre } : undefined,
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(stories);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch stories' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, author, content, genre } = body;

        if (!title || !content || !genre) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const story = await prisma.story.create({
            data: {
                title,
                author: author || 'Anonymous',
                content,
                genre,
            },
        });

        return NextResponse.json(story, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create story' }, { status: 500 });
    }
}
