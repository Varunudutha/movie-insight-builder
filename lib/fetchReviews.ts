import { Review } from "@/types/review";

export async function fetchReviews(imdbId: string): Promise<Review[]> {
    try {
        const apiKey = process.env.TMDB_API_KEY;
        if (!apiKey) throw new Error("TMDB API key not configured");

        // Step 1: Find TMDB ID from IMDb ID
        const findResponse = await fetch(
            `https://api.tmdb.org/3/find/${imdbId}?external_source=imdb_id&api_key=${apiKey}`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!findResponse.ok) {
            console.error(`[TMDB Find Reviews] Error: ${findResponse.status}`);
            return [];
        }

        const findData = await findResponse.json();
        const tmdbMovie = findData.movie_results?.[0];

        if (!tmdbMovie) {
            console.warn(`[TMDB Find Reviews] No results for: ${imdbId}`);
            return [];
        }

        const tmdbId = tmdbMovie.id;

        // Step 2: Fetch Reviews using TMDB ID
        const reviewsResponse = await fetch(
            `https://api.tmdb.org/3/movie/${tmdbId}/reviews?api_key=${apiKey}`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!reviewsResponse.ok) {
            console.error(`[TMDB Reviews] Error: ${reviewsResponse.status}`);
            return [];
        }

        const reviewsData = await reviewsResponse.json();

        // Clean text and Return limited 5–8 reviews
        return (reviewsData.results || []).slice(0, 6).map((review: any) => ({
            id: review.id,
            author: review.author,
            content: review.content.replace(/<[^>]*>?/gm, ''), // Very basic HTML strip if present
            rating: review.author_details?.rating || null,
            createdAt: review.created_at,
        }));
    } catch (error: any) {
        console.error('[lib/fetchReviews] Safe Fallback:', error.message);
        return [];
    }
}
