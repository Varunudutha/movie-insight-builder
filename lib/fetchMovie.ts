import { MovieData } from "@/types/movie";

export async function fetchMovie(imdbId: string): Promise<MovieData> {
    const apiKey = process.env.OMDB_API_KEY;
    if (!apiKey) throw new Error("OMDb API key not configured");

    const response = await fetch(`https://www.omdbapi.com/?i=${imdbId}&apikey=${apiKey}`);

    if (!response.ok) {
        throw new Error("Failed to fetch movie data");
    }

    const data = await response.json();

    if (data.Response === "False") {
        throw new Error(data.Error || "Movie not found");
    }

    return {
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
}
