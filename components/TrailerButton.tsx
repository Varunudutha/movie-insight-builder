"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Info } from "lucide-react";
import TrailerModal from "./TrailerModal";

export default function TrailerButton({ imdbId }: { imdbId: string }) {
    const [videoKey, setVideoKey] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchKey = async () => {
            try {
                const res = await fetch(`/api/trailer?id=${imdbId}`);
                const data = await res.json();
                setVideoKey(data.trailerKey);
            } catch (error) {
                console.warn("Failed to fetch trailer key");
            } finally {
                setLoading(false);
            }
        };
        fetchKey();
    }, [imdbId]);

    if (loading) return (
        <div className="h-12 w-36 bg-white/5 animate-pulse rounded-full border border-white/5" />
    );

    if (!videoKey) {
        return (
            <div className="flex items-center gap-2 text-gray-500 text-sm font-medium py-3 px-4">
                <Info className="w-4 h-4" />
                <span>Trailer not available</span>
            </div>
        );
    }

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="group relative flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold shadow-[0_10px_20px_-5px_rgba(59,130,246,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(59,130,246,0.6)] transition-all duration-300 overflow-hidden"
            >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12" />

                <Play className="w-5 h-5 fill-white" />
                <span className="tracking-wide">Play Trailer</span>
            </motion.button>

            <TrailerModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                videoKey={videoKey}
            />
        </>
    );
}
