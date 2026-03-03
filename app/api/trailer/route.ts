import { NextResponse } from 'next/server';
import { fetchTrailer } from '@/lib/fetchTrailer';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Missing IMDb ID' }, { status: 400 });
    }

    try {
        const trailerKey = await fetchTrailer(id);
        return NextResponse.json({ trailerKey }, { status: 200 });
    } catch (error: any) {
        console.error('[API] Trailer error:', error.message);
        return NextResponse.json({ error: error.message || 'Failed to fetch trailer' }, { status: 500 });
    }
}
