export async function fetchTrailer(imdbId: string): Promise<string | null> {
    try {
        const apiKey = process.env.TMDB_API_KEY;
        if (!apiKey) throw new Error("TMDB API key not configured");

        // Step 1: Find TMDB ID from IMDb ID
        const findResponse = await fetch(
            `https://api.tmdb.org/3/find/${imdbId}?external_source=imdb_id&api_key=${apiKey}`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!findResponse.ok) {
            console.error(`[TMDB Trailer Find] Error: ${findResponse.status}`);
            return null;
        }

        const findData = await findResponse.json();
        const tmdbMovie = findData.movie_results?.[0];

        if (!tmdbMovie) {
            console.warn(`[TMDB Trailer Find] No movie results for: ${imdbId}`);
            return null;
        }

        const tmdbId = tmdbMovie.id;

        // Step 2: Fetch Videos using TMDB ID
        const videosResponse = await fetch(
            `https://api.tmdb.org/3/movie/${tmdbId}/videos?api_key=${apiKey}`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!videosResponse.ok) {
            console.error(`[TMDB Videos] Error: ${videosResponse.status}`);
            return null;
        }

        const videosData = await videosResponse.json();

        // Find the first YouTube Trailer
        const trailer = (videosData.results || []).find(
            (video: any) => video.type === "Trailer" && video.site === "YouTube"
        );

        return trailer ? trailer.key : null;
    } catch (error: any) {
        console.error('[lib/fetchTrailer] Safe Fallback:', error.message);
        return null;
    }
}
