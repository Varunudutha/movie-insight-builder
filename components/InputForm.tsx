"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import { isValidImdbId } from "@/utils/validation";

interface InputFormProps {
    onSubmit: (id: string) => void;
    isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
    const [imdbId, setImdbId] = useState("");
    const [touched, setTouched] = useState(false);

    const isValid = isValidImdbId(imdbId);
    const showError = touched && !isValid && imdbId.length > 0;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTouched(true);
        if (isValid && !isLoading) {
            onSubmit(imdbId);
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="w-full max-w-2xl mx-auto mb-12"
        >
            <div className="relative flex flex-col items-center">
                <label htmlFor="imdbId" className="sr-only">IMDb Movie ID</label>
                <div className="relative w-full group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
                    </div>
                    <input
                        id="imdbId"
                        type="text"
                        className="block w-full pl-12 pr-32 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent backdrop-blur-md shadow-lg transition-all text-lg"
                        placeholder="Enter IMDb ID (e.g., tt0133093)"
                        value={imdbId}
                        onChange={(e) => {
                            setImdbId(e.target.value);
                            setTouched(true);
                        }}
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!isValid || isLoading}
                        className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all flex items-center shadow-[0_0_15px_rgba(37,99,235,0.4)] disabled:shadow-none"
                    >
                        {isLoading ? "Loading..." : "Analyze"}
                    </button>
                </div>

                {showError && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-sm mt-3 self-start pl-4 font-medium"
                    >
                        Please enter a valid IMDb ID (e.g., tt0133093)
                    </motion.p>
                )}
            </div>
        </motion.form>
    );
}
