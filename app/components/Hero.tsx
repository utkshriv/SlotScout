"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-base font-medium tracking-wide text-scout-green bg-scout-green/10 rounded-full border border-scout-green/20">
          COMING SOON
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
          Your U.S. Visa, <span className="text-scout-green">Automated.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Stop refreshing. Start packing. The intelligent platform that helps you find visa slots and automates filling your DS-160 is almost here.
        </p>
      </motion.div>
    </section>
  );
}
