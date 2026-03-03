"use client";

import { motion } from "framer-motion";
import { MovieData } from "@/types/movie";
import { Star, Clock, Calendar, Hash } from "lucide-react";
import TrailerButton from "./TrailerButton";
import ReceptionBadge from "./ReceptionBadge";

export default function MovieCard({ movie }: { movie: MovieData }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative bg-[#0a0e17]/80 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] mb-12"
        >
            <div className="flex flex-col md:flex-row">
                {/* Poster Section */}
                <div className="relative w-full md:w-80 shrink-0 overflow-hidden group/poster">
                    <img
                        src={movie.poster !== "N/A" ? movie.poster : "/placeholder.png"}
                        alt={movie.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/poster:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent opacity-60" />
                </div>

                {/* Content Section */}
                <div className="flex-1 p-8 flex flex-col justify-between">
                    <div className="space-y-8">
                        {/* Header: Title & Badges */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-4">
                                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">
                                        {movie.title}
                                    </h2>
                                    <div className="pt-2">
                                        <ReceptionBadge rating={movie.imdbRating} />
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4">
                                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-gray-400 font-bold text-[10px] uppercase tracking-widest">
                                        <Calendar className="w-3 h-3 text-blue-400" /> {movie.year}
                                    </div>
                                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-gray-400 font-bold text-[10px] uppercase tracking-widest">
                                        <Clock className="w-3 h-3 text-blue-400" /> {movie.runtime}
                                    </div>
                                    <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400 font-bold text-[10px] uppercase tracking-widest">
                                        <Star className="w-3 h-3 fill-blue-400" /> {movie.imdbRating}/10
                                    </div>
                                </div>
                            </div>

                            <div className="shrink-0">
                                <TrailerButton imdbId={movie.imdbID} />
                            </div>
                        </div>

                        {/* Synopsis */}
                        <div className="space-y-3">
                            <h4 className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                                <Hash className="w-3 h-3 text-blue-400" /> Storyline
                            </h4>
                            <p className="text-gray-300 text-lg leading-relaxed font-medium line-clamp-4">
                                {movie.plot}
                            </p>
                        </div>

                        {/* Metadata Grid */}
                        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                            <div className="space-y-1">
                                <span className="text-gray-600 text-[9px] font-black uppercase tracking-widest">Director</span>
                                <p className="text-white font-bold text-sm tracking-tight">{movie.director}</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-gray-600 text-[9px] font-black uppercase tracking-widest">Genre</span>
                                <p className="text-white font-bold text-sm tracking-tight">{movie.genre}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
