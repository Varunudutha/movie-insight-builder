"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/formatters";

export default function ReceptionBadge({ rating }: { rating: string }) {
    const numRating = parseFloat(rating);

    let config = {
        text: "Average",
        icon: "✨",
        gradient: "from-blue-500/20 to-purple-500/20",
        border: "border-white/10",
        glow: "shadow-none"
    };

    if (numRating >= 8) {
        config = {
            text: "Critically Acclaimed",
            icon: "🔥",
            gradient: "from-orange-600/20 to-red-600/20",
            border: "border-orange-500/30",
            glow: "shadow-[0_0_20px_rgba(249,115,22,0.2)]"
        };
    } else if (numRating >= 6) {
        config = {
            text: "Well Received",
            icon: "👍",
            gradient: "from-emerald-600/20 to-teal-600/20",
            border: "border-emerald-500/30",
            glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]"
        };
    } else if (numRating >= 4) {
        config = {
            text: "Mixed Reception",
            icon: "⚠",
            gradient: "from-amber-600/20 to-yellow-600/20",
            border: "border-amber-500/30",
            glow: "shadow-[0_0_20px_rgba(245,158,11,0.15)]"
        };
    } else if (numRating > 0) {
        config = {
            text: "Poor Reception",
            icon: "👎",
            gradient: "from-rose-600/20 to-red-600/20",
            border: "border-rose-500/30",
            glow: "shadow-[0_0_20px_rgba(244,63,94,0.15)]"
        };
    }

    if (isNaN(numRating)) return null;

    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -1 }}
            className={cn(
                "inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-xl transition-all duration-300",
                config.gradient,
                config.border,
                config.glow
            )}
        >
            <span className="text-xs">{config.icon}</span>
            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white/90">
                {config.text}
            </span>
        </motion.div>
    );
}
