import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        // Validation 1: Missing ID
        if (!id) {
            return NextResponse.json({ error: "Missing IMDb ID query parameter" }, { status: 400 });
        }

        // Validation 2: Safe Environment Variable Check
        const apiKey = process.env.OMDB_API_KEY;
        if (!apiKey) {
            console.error("[Server Error] OMDB API Key is missing in environment variables.");
            return NextResponse.json(
                { error: "Server configuration error. API key is missing." },
                { status: 500 }
            );
        }

        // Perform Fetch to OMDb API
        const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`);

        // Validation 3: Network / Fetch Error
        if (!response.ok) {
            console.error(`[Server Error] Network failure while contacting OMDb: ${response.status} ${response.statusText}`);
            return NextResponse.json(
                { error: "Failed to communicate with the OMDb service due to a network error." },
                { status: 500 }
            );
        }

        const data = await response.json();

        // Validation 4: Proper OMDb Response Validation for "False"
        if (data.Response === "False") {
            console.error(`[OMDb Error] ${data.Error} for ID: ${id}`);
            return NextResponse.json(
                { error: data.Error || "Movie not found!" },
                { status: 404 }
            );
        }

        // Map the OMDb JSON response to our clean frontend interface safely
        const movieData = {
            imdbID: data.imdbID,
            title: data.Title,
            year: data.Year,
            poster: data.Poster !== "N/A" ? data.Poster : "",
            plot: data.Plot,
            director: data.Director,
            actors: data.Actors,
            genre: data.Genre,
            runtime: data.Runtime,
            imdbRating: data.imdbRating,
            boxOffice: data.BoxOffice !== "N/A" ? data.BoxOffice : undefined,
        };

        // Return successful structured JSON
        return NextResponse.json(movieData, { status: 200 });

    } catch (error: any) {
        // Ultimate Catch-All for unhandled promise rejections or parsing errors
        console.error(`[Unhandled Server Exception] /api/movie:`, error);
        return NextResponse.json(
            { error: "An unexpected internal server error occurred." },
            { status: 500 }
        );
    }
}
