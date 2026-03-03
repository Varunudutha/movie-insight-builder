"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function ErrorState({ message }: { message: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/20 backdrop-blur-md rounded-2xl p-6 text-center shadow-[0_0_30px_rgba(239,68,68,0.15)] mb-8 max-w-2xl mx-auto"
        >
            <div className="flex items-center justify-center gap-3 mb-2">
                <AlertTriangle className="text-red-400 w-6 h-6" />
                <h3 className="text-lg font-bold text-red-400">Error Occurred</h3>
            </div>
            <p className="text-red-200">{message}</p>
        </motion.div>
    );
}
