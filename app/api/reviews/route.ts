import { NextResponse } from 'next/server';
import { fetchReviews } from '@/lib/fetchReviews';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Missing IMDb ID' }, { status: 400 });
    }

    try {
        const reviewsData = await fetchReviews(id);
        return NextResponse.json(reviewsData, { status: 200 });
    } catch (error: any) {
        console.error('[API] Reviews error:', error.message);
        return NextResponse.json({ error: error.message || 'Failed to fetch reviews' }, { status: 500 });
    }
}
