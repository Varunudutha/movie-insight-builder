"use client";

import { motion } from "framer-motion";

export default function LoadingSkeleton() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full space-y-12"
        >
            {/* AI Sentiment Skeleton */}
            <div className="bg-[#0a0e17]/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-between">
                    <div className="flex-1 space-y-6 w-full">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/10"></div>
                            <div className="h-8 bg-white/5 rounded-lg w-48"></div>
                        </div>
                        <div className="h-10 bg-white/5 rounded-full w-32"></div>
                        <div className="h-24 bg-white/5 rounded-xl w-full"></div>
                        <div className="space-y-4">
                            <div className="h-6 bg-white/5 rounded-lg w-full"></div>
                            <div className="h-6 bg-white/5 rounded-lg w-full"></div>
                        </div>
                    </div>
                    <div className="w-48 h-48 bg-white/5 rounded-2xl shrink-0"></div>
                </div>
            </div>

            {/* Movie Card Skeleton */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                <div className="w-64 h-96 bg-white/5 rounded-xl shrink-0 mx-auto md:mx-0"></div>
                <div className="flex-1 py-4 space-y-8">
                    <div className="h-12 bg-white/5 rounded-xl w-3/4"></div>
                    <div className="flex gap-4">
                        <div className="h-8 bg-white/5 rounded-full w-24"></div>
                        <div className="h-8 bg-white/5 rounded-full w-24"></div>
                        <div className="h-8 bg-white/5 rounded-full w-24"></div>
                    </div>
                    <div className="space-y-4 pt-4">
                        <div className="h-4 bg-white/5 rounded w-full"></div>
                        <div className="h-4 bg-white/5 rounded w-full"></div>
                        <div className="h-4 bg-white/5 rounded w-5/6"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5">
                        <div className="h-12 bg-white/5 rounded-lg"></div>
                        <div className="h-12 bg-white/5 rounded-lg"></div>
                    </div>
                </div>
            </div>

            {/* Cast Skeleton */}
            <div className="space-y-6">
                <div className="h-8 bg-white/5 rounded-lg w-40 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                </div>
                <div className="flex gap-4 overflow-hidden">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="w-40 h-64 bg-white/5 rounded-2xl shrink-0 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
