"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InputForm from "@/components/InputForm";
import MovieCard from "@/components/MovieCard";
import CastSection from "@/components/CastSection";
import ReviewsSection from "@/components/ReviewsSection";
import AISentimentCard from "@/components/AISentimentCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ErrorState from "@/components/ErrorState";
import { Sparkles, BrainCircuit, TrendingUp } from "lucide-react";

import { MovieData } from "@/types/movie";
import { CastMember } from "@/types/cast";
import { Review } from "@/types/review";
import { SentimentAnalysis } from "@/types/sentiment";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnalyze = async (imdbId: string) => {
    setIsSubmitting(true);
    // Smooth transition to results page
    router.push(`/movie/${imdbId}`);
  };

  return (
    <main className="min-h-screen flex items-center justify-center pt-20 pb-24 px-6 sm:px-8 lg:px-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 font-bold tracking-[0.2em] text-[10px] uppercase">
            AI-POWERED MOVIE INTELLIGENCE
          </div>
          <div className="flex flex-col items-center gap-6 mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 15, stiffness: 200 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
              <img src="/icon.png" alt="Logo" className="w-24 h-24 md:w-32 md:h-32 object-contain relative z-10" />
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/40 leading-none -mt-4">
              Movie Insight Builder
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Instantly aggregate metadata, cast details, audience reviews, and <span className="text-blue-400">local AI sentiment</span> in one premium dashboard.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <InputForm onSubmit={handleAnalyze} isLoading={isSubmitting} />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 flex flex-wrap justify-center gap-8 text-gray-500 grayscale opacity-40"
        >
          <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[10px]">
            <Sparkles className="w-4 h-4" /> Local NLP
          </div>
          <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[10px]">
            <BrainCircuit className="w-4 h-4" /> Deep Analysis
          </div>
          <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[10px]">
            <TrendingUp className="w-4 h-4" /> Real-time Data
          </div>
        </motion.div>
      </div>
    </main>
  );
}

