"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Review } from "@/types/review";
import ReviewCard from "./ReviewCard";
import { MessageSquareText, X, Star, Calendar } from "lucide-react";

export default function ReviewsSection({ reviews }: { reviews: Review[] }) {
    const [selectedReview, setSelectedReview] = useState<Review | null>(null);

    // Close on ESC
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedReview(null);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    // Prevent scroll when modal is open
    useEffect(() => {
        if (selectedReview) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [selectedReview]);

    return (
        <section className="mb-12 relative animate-fade-in">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                <MessageSquareText className="text-blue-400 h-6 w-6" /> Audience Reviews
            </h3>

            {(!reviews || reviews.length === 0) ? (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full py-16 bg-white/5 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-center gap-4"
                >
                    <div className="p-4 bg-white/5 rounded-full border border-white/5">
                        <MessageSquareText className="w-8 h-8 text-gray-600" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-gray-400 font-semibold text-lg">No audience reviews available yet.</p>
                        <p className="text-gray-500 text-sm">We couldn't find any recent verified reviews for this title.</p>
                    </div>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((r, i) => (
                        <ReviewCard
                            key={r.id || i}
                            review={r}
                            index={i}
                            onClick={setSelectedReview}
                            isDimmed={!!selectedReview && selectedReview !== r}
                        />
                    ))}
                </div>
            )}

            <AnimatePresence>
                {selectedReview && (
                    <>
                        {/* Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedReview(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6"
                        >
                            {/* Modal */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                onClick={(e) => e.stopPropagation()}
                                className="relative w-full max-w-3xl max-h-[85vh] bg-[#0d1117] border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col"
                            >
                                {/* Modal Header */}
                                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                            {selectedReview.author.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-lg">{selectedReview.author}</h4>
                                            <div className="flex items-center gap-3 text-xs text-gray-400">
                                                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(selectedReview.createdAt).toLocaleDateString()}</span>
                                                {selectedReview.rating && (
                                                    <span className="flex items-center gap-1 text-yellow-500 font-bold">
                                                        <Star className="w-3 h-3 fill-yellow-500" /> {selectedReview.rating}/10
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedReview(null)}
                                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                {/* Modal Content */}
                                <div className="p-8 overflow-y-auto custom-scrollbar">
                                    <div className="prose prose-invert max-w-none">
                                        <p className="text-gray-200 text-lg leading-relaxed italic border-l-4 border-blue-500 pl-6 py-2">
                                            "{selectedReview.content}"
                                        </p>
                                    </div>
                                </div>

                                {/* Modal Footer */}
                                <div className="p-4 bg-white/5 border-t border-white/10 flex justify-center">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Verified Production Insight</span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
}
