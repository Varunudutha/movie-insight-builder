"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/formatters";

interface ConfidenceGaugeProps {
    confidence: number;
    size?: number;
    strokeWidth?: number;
    classification: string;
}

export default function ConfidenceGauge({
    confidence,
    size = 180,
    strokeWidth = 10,
    classification
}: ConfidenceGaugeProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (confidence / 100) * circumference;

    const getColors = () => {
        if (confidence === 0) return { stroke: "text-gray-800", text: "text-gray-500" };
        switch (classification) {
            case "Positive": return { stroke: "text-emerald-400", text: "text-emerald-400" };
            case "Mixed": return { stroke: "text-amber-400", text: "text-amber-400" };
            case "Negative": return { stroke: "text-rose-400", text: "text-rose-400" };
            default: return { stroke: "text-blue-400", text: "text-blue-400" };
        }
    };

    const colors = getColors();

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg className="w-full h-full -rotate-90 transform" viewBox={`0 0 ${size} ${size}`}>
                {/* Track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    className="text-white/5"
                />

                {/* Gradient Definition */}
                <defs>
                    <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                </defs>

                {/* Progress */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.5, ease: "easeOut", type: "spring", damping: 20 }}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={confidence > 0 ? "url(#gaugeGradient)" : "currentColor"}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                    className={cn("transition-all duration-300", colors.stroke)}
                />
            </svg>

            {/* Content */}
            <div className="absolute flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <span className={cn("text-5xl font-black tracking-tighter", colors.text)}>
                        {confidence}
                    </span>
                    <span className="text-gray-500 font-black text-xs ml-0.5">%</span>
                </motion.div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500 mt-1">
                    Confidence
                </span>
            </div>
        </div>
    );
}
