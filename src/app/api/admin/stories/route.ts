import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
    // fetch all stories including unpublished ones, sorted by newest
    try {
        const stories = await prisma.story.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(stories);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch stories' }, { status: 500 });
    }
}
