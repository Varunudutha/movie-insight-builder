"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/formatters";

interface AudienceMoodProps {
    classification: 'Positive' | 'Mixed' | 'Negative';
}

export default function AudienceMood({ classification }: AudienceMoodProps) {
    const config = {
        Positive: {
            emoji: "😊",
            text: "Loved by Audiences",
            color: "text-emerald-400",
            glow: "shadow-[0_0_15px_rgba(52,211,153,0.3)]",
            bg: "bg-emerald-500/10"
        },
        Mixed: {
            emoji: "😐",
            text: "Mixed Reactions",
            color: "text-amber-400",
            glow: "shadow-[0_0_15px_rgba(251,191,36,0.2)]",
            bg: "bg-amber-500/10"
        },
        Negative: {
            emoji: "😕",
            text: "Divided Opinions",
            color: "text-rose-400",
            glow: "shadow-[0_0_15px_rgba(244,63,94,0.3)]",
            bg: "bg-rose-500/10"
        }
    };

    const current = config[classification];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn(
                "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md transition-all",
                current.bg,
                current.glow
            )}
        >
            <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12, delay: 0.2 }}
                className="text-lg"
            >
                {current.emoji}
            </motion.span>
            <span className={cn("text-sm font-bold tracking-tight", current.color)}>
                {current.text}
            </span>
        </motion.div>
    );
}
