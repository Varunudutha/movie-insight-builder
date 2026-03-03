"use client";

import { motion } from "framer-motion";
import { Review } from "@/types/review";
import { MessageSquareQuote, Star, ExternalLink } from "lucide-react";
import { cn } from "@/utils/formatters";

interface ReviewCardProps {
    review: Review;
    index: number;
    onClick: (review: Review) => void;
    isDimmed?: boolean;
}

export default function ReviewCard({ review, index, onClick, isDimmed }: ReviewCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isDimmed ? 0.4 : 1, y: 0 }}
            whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onClick(review)}
            className={cn(
                "bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col h-72 cursor-pointer transition-all duration-300 relative group overflow-hidden",
                isDimmed && "pointer-events-none"
            )}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {review.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h4 className="text-white font-medium text-sm">{review.author}</h4>
                        <span className="text-xs text-gray-400">
                            {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                {review.rating && (
                    <div className="flex items-center gap-1 bg-yellow-400/10 text-yellow-400 px-2.5 py-1 rounded-full text-xs font-semibold border border-yellow-400/20">
                        <Star className="w-3 h-3 fill-yellow-400" />
                        {review.rating}/10
                    </div>
                )}
            </div>

            <div className="relative flex-1 overflow-hidden font-display">
                <MessageSquareQuote className="absolute -top-1 -left-1 w-8 h-8 text-white/5" />
                <p className="text-gray-300 text-sm leading-relaxed pl-6 line-clamp-4 italic">
                    "{review.content}"
                </p>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Review Clip</span>
                <div className="flex items-center gap-1 text-xs font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Full <ExternalLink className="w-3 h-3" />
                </div>
            </div>

            {/* Subtle Gradient Overlay for bottom */}
            <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-[#0a0e17]/40 to-transparent pointer-events-none" />
        </motion.div>
    );
}
