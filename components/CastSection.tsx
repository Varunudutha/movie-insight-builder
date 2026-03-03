"use client";

import { motion } from "framer-motion";
import { CastMember } from "@/types/cast";
import Image from "next/image";
import { User } from "lucide-react";

export default function CastSection({ cast }: { cast: CastMember[] }) {
    if (!cast || cast.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
        >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <User className="text-blue-400 h-6 w-6" /> Top Cast
            </h3>

            <div className="flex overflow-x-auto pb-6 gap-4 snap-x snap-mandatory hide-scrollbar sm:custom-scrollbar">
                {cast.map((actor, idx) => (
                    <motion.div
                        key={actor.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="shrink-0 w-36 bg-white/5 border border-white/10 rounded-2xl p-3 snap-start hover:bg-white/10 transition-colors"
                    >
                        <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden mb-3 bg-gray-800 border border-white/5">
                            {actor.profilePath && actor.profilePath !== "N/A" ? (
                                <Image
                                    src={actor.profilePath}
                                    alt={`${actor.name} Profile`}
                                    width={144}
                                    height={216}
                                    className="object-cover w-full h-full"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 bg-gray-800/80">
                                    <User className="w-8 h-8 mb-2 opacity-50" />
                                    <span className="text-[10px] uppercase font-bold text-gray-600 tracking-wider">No Avatar</span>
                                </div>
                            )}
                        </div>
                        <h4 className="text-sm font-semibold text-white truncate">{actor.name}</h4>
                        <p className="text-xs text-gray-400 truncate">{actor.character}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
