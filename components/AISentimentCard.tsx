"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SentimentAnalysis } from "@/types/sentiment";
import { BrainCircuit, Copy, Check, TrendingUp, UserCheck, Star, Info } from "lucide-react";
import { cn } from "@/utils/formatters";
import AudienceMood from "./AudienceMood";
import ConfidenceGauge from "./ConfidenceGauge";

export default function AISentimentCard({ sentiment, imdbRating }: { sentiment: SentimentAnalysis, imdbRating: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(sentiment.summary);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const getGlowColor = (type: string) => {
        switch (type) {
            case "Positive": return "from-emerald-500/20";
            case "Mixed": return "from-amber-500/20";
            case "Negative": return "from-rose-500/20";
            default: return "from-blue-500/20";
        }
    };

    const glowColor = getGlowColor(sentiment.classification);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mb-8"
        >
            {/* Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${glowColor} to-transparent rounded-[2rem] blur-xl opacity-50`} />

            <div className="relative w-full bg-[#0a0e17]/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]">

                {/* Copy Button */}
                <button
                    onClick={handleCopy}
                    className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-all group flex items-center gap-2"
                >
                    <AnimatePresence mode="wait">
                        {copied ? (
                            <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-emerald-400 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                                <Check className="w-4 h-4" /> Insight Copied
                            </motion.span>
                        ) : (
                            <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-gray-400 group-hover:text-white flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                                <Copy className="w-4 h-4" /> Copy
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>

                <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-between">
                    <div className="flex-1 space-y-8 w-full">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-blue-500/20 rounded-xl border border-blue-500/30">
                                <BrainCircuit className="w-6 h-6 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                                AI Sentiment Insight
                            </h3>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex flex-wrap items-center gap-4">
                                <AudienceMood classification={sentiment.classification} />

                                {sentiment.hasReviews && sentiment.themes.map((theme, i) => (
                                    <motion.span
                                        key={theme}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + (i * 0.1) }}
                                        className="px-3 py-1.5 bg-blue-500/5 border border-blue-500/20 text-blue-400 rounded-lg text-xs font-bold tracking-wider uppercase group hover:bg-blue-500/10 transition-colors"
                                    >
                                        #{theme}
                                    </motion.span>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/5 rounded-xl p-6 relative">
                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-l-xl" />
                            <div className="flex items-start gap-3">
                                {!sentiment.hasReviews && (
                                    <Info className="w-5 h-5 text-amber-400 mt-1 shrink-0" />
                                )}
                                <p className="text-gray-200 text-lg leading-relaxed font-medium italic">
                                    "{sentiment.summary}"
                                </p>
                            </div>
                        </div>

                        {/* Breakdown Bars */}
                        {sentiment.hasReviews && (
                            <div className="space-y-4 pt-4 border-t border-white/5">
                                <h4 className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                                    <TrendingUp className="w-3 h-3" /> Opinion Breakdown
                                </h4>
                                <div className="space-y-4">
                                    <BreakdownBar label="Positive" percent={sentiment.breakdown.positive} color="bg-emerald-500" />
                                    <BreakdownBar label="Mixed/Neutral" percent={sentiment.breakdown.neutral} color="bg-amber-500" />
                                    <BreakdownBar label="Negative" percent={sentiment.breakdown.negative} color="bg-rose-500" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="shrink-0 flex flex-col gap-8 w-full lg:w-auto">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/5 shadow-inner">
                            <h4 className="text-gray-500 text-[10px] font-bold mb-6 uppercase tracking-[0.3em] flex items-center gap-2">
                                <UserCheck className="w-3 h-3 text-blue-400" /> Analysis Metrics
                            </h4>

                            <div className="grid grid-cols-2 gap-8 mb-8">
                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-1.5 mb-1">
                                        <Star className="w-3 h-3 fill-yellow-500" />
                                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">IMDb</span>
                                    </div>
                                    <p className="text-3xl font-black text-white">{imdbRating}<span className="text-xs text-gray-600">/10</span></p>
                                </div>
                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-1.5 mb-1">
                                        <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
                                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">AI Flow</span>
                                    </div>
                                    <p className="text-3xl font-black text-white">{sentiment.confidence}<span className="text-xs text-gray-600">%</span></p>
                                </div>
                            </div>

                            <div className="border-t border-white/5 pt-8 flex justify-center">
                                <ConfidenceGauge
                                    confidence={sentiment.confidence}
                                    classification={sentiment.classification}
                                    size={170}
                                />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </motion.div>
    );
}

function BreakdownBar({ label, percent, color }: { label: string, percent: number, color: string }) {
    return (
        <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span className="text-gray-500">{label}</span>
                <span className="text-white">{percent}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
                    className={cn("h-full rounded-full", color)}
                />
            </div>
        </div>
    );
}
