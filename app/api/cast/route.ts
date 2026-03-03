import { NextResponse } from 'next/server';
import { fetchCast } from '@/lib/fetchCast';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'Missing IMDb ID' }, { status: 400 });
    }

    try {
        const castData = await fetchCast(id);
        return NextResponse.json(castData, { status: 200 });
    } catch (error: any) {
        console.error('[API] Cast error:', error.message);
        return NextResponse.json({ error: error.message || 'Failed to fetch cast' }, { status: 500 });
    }
}
