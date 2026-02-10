"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { submitEmail } from "../actions";

export function EmailCapture() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    const handleSubmit = async (formData: FormData) => {
        setStatus("loading");
        setMessage("");

        const result = await submitEmail(formData);

        if (result.success) {
            setStatus("success");
            setMessage(result.message);
        } else {
            setStatus("error");
            setMessage(result.message);
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <motion.div
            className="w-full max-w-xl mx-auto relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
        >
            {status === "success" ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-lg bg-scout-green/20 border border-scout-green/30 text-scout-green flex items-center justify-center gap-2"
                >
                    <Check className="w-5 h-5" />
                    <span className="font-medium">You&apos;re on the list! Watch your inbox.</span>
                </motion.div>
            ) : (
                <form action={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input
                        name="email"
                        type="email"
                        placeholder="Enter your email for priority access"
                        className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-scout-green/50 focus:border-transparent transition-all glass disabled:opacity-50"
                        required
                        disabled={status === "loading"}
                    />
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="px-6 py-3 bg-scout-green hover:bg-emerald-500 text-black font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed min-w-[140px]"
                    >
                        {status === "loading" ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <>
                                Join Waitlist
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>
            )}

            {status === "error" && (
                <p className="mt-2 text-xs text-red-400 text-center animate-pulse">
                    {message}
                </p>
            )}

            {status !== "success" && status !== "error" && (
                <p className="mt-3 text-xs text-gray-500 text-center">
                    Zero spam. Unsubscribe anytime.
                </p>
            )}
        </motion.div>
    );
}
