"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import MovieCard from "@/components/MovieCard";
import CastSection from "@/components/CastSection";
import ReviewsSection from "@/components/ReviewsSection";
import AISentimentCard from "@/components/AISentimentCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ErrorState from "@/components/ErrorState";
import { Search } from "lucide-react";

import { MovieData } from "@/types/movie";
import { CastMember } from "@/types/cast";
import { Review } from "@/types/review";
import { SentimentAnalysis } from "@/types/sentiment";

export default function MoviePage() {
    const { id } = useParams();
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [movie, setMovie] = useState<MovieData | null>(null);
    const [cast, setCast] = useState<CastMember[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [sentiment, setSentiment] = useState<SentimentAnalysis | null>(null);

    useEffect(() => {
        if (id && typeof id === 'string') {
            handleAnalyze(id);
        }
    }, [id]);

    const handleAnalyze = async (imdbId: string) => {
        setLoading(true);
        setError(null);

        try {
            // Step 1: Fetch Movie Data
            const mRes = await fetch(`/api/movie?id=${imdbId}`);
            if (!mRes.ok) throw new Error((await mRes.json())?.error || "Failed to fetch movie data");
            const mData = await mRes.json();
            setMovie(mData);

            // Step 2: Parallel fetch Cast & Reviews
            const [cRes, rRes] = await Promise.all([
                fetch(`/api/cast?id=${imdbId}`),
                fetch(`/api/reviews?id=${imdbId}`)
            ]);

            if (!cRes.ok || !rRes.ok) {
                throw new Error("Failed to fetch additional data from TMDB");
            }

            const cData = await cRes.json();
            const rData = await rRes.json();

            setCast(cData);
            setReviews(rData);

            // Step 3: Analyze Sentiment using Reviews if available
            if (rData && rData.length > 0) {
                const sRes = await fetch(`/api/analyze`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ reviews: rData })
                });

                if (sRes.ok) {
                    const sData = await sRes.json();
                    setSentiment(sData);
                }
            }

        } catch (err: any) {
            console.error(err);
            setError(err.message || "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen pt-20 pb-24 px-6 sm:px-8 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <button
                        onClick={() => router.push('/')}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors py-2 px-4 rounded-xl bg-white/5 border border-white/10"
                    >
                        <Search className="w-4 h-4" /> New Search
                    </button>

                    <div className="flex items-center gap-4">
                        <img src="/icon.png" alt="Logo" className="w-8 h-8 object-contain opacity-80" />
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">Live Production Analysis</span>
                        </div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {error && <ErrorState key="error" message={error} />}

                    {loading && <LoadingSkeleton key="loading" />}

                    {!loading && !error && movie && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, staggerChildren: 0.2 }}
                            className="space-y-12"
                        >
                            <div id="results">
                                {sentiment && <AISentimentCard sentiment={sentiment} imdbRating={movie.imdbRating} />}
                                <MovieCard movie={movie} />
                                <CastSection cast={cast} />
                                <ReviewsSection reviews={reviews} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}
