import { CastMember } from "@/types/cast";

// First fetch TMDB id using IMDB id (find endpoint), then fetch credits
export async function fetchCast(imdbId: string): Promise<CastMember[]> {
    try {
        const apiKey = process.env.TMDB_API_KEY;
        if (!apiKey) throw new Error("TMDB API key not configured");

        // Step 1: Find TMDB ID from IMDb ID
        // Using api.tmdb.org as alternative host for stability in some networks
        const findResponse = await fetch(
            `https://api.tmdb.org/3/find/${imdbId}?external_source=imdb_id&api_key=${apiKey}`,
            { signal: AbortSignal.timeout(5000) } // 5s timeout
        );

        if (!findResponse.ok) {
            console.error(`[TMDB Find] Error: ${findResponse.status}`);
            return [];
        }

        const findData = await findResponse.json();
        const tmdbMovie = findData.movie_results?.[0];

        if (!tmdbMovie) {
            console.warn(`[TMDB Find] No movie results for: ${imdbId}`);
            return [];
        }

        const tmdbId = tmdbMovie.id;

        // Step 2: Fetch Cast using TMDB ID
        const creditsResponse = await fetch(
            `https://api.tmdb.org/3/movie/${tmdbId}/credits?api_key=${apiKey}`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!creditsResponse.ok) {
            console.error(`[TMDB Credits] Error: ${creditsResponse.status}`);
            return [];
        }

        const creditsData = await creditsResponse.json();

        // Return top 10 cast members
        return (creditsData.cast || []).slice(0, 10).map((actor: any) => ({
            id: actor.id,
            name: actor.name,
            character: actor.character,
            profilePath: actor.profile_path ? `https://image.tmdb.org/t/p/w500${actor.profile_path}` : null,
        }));
    } catch (error: any) {
        console.error('[lib/fetchCast] Safe Fallback:', error.message);
        return [];
    }
}
