"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function HeatmapTeaser() {
    // Generate a grid of random slot availabilities (simulated)
    const [slots, setSlots] = useState<{ id: number; status: 'available' | 'booked' | 'unavailable' }[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            const generated = Array.from({ length: 42 }).map((_, i) => ({
                id: i,
                status: Math.random() > 0.8 ? 'available' : Math.random() > 0.6 ? 'booked' : 'unavailable',
            })) as { id: number; status: 'available' | 'booked' | 'unavailable' }[];
            setSlots(generated);
        }, 0);

        // Simple blinking effect for 'available' slots
        const interval = setInterval(() => {
            setSlots(prev => prev.map(slot =>
                slot.status === 'available' && Math.random() > 0.7
                    ? { ...slot, status: 'available' } // Trigger re-render or could change state slightly
                    : slot
            ));
        }, 2000);
        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, []);

    return (
        <div className="w-full max-w-sm mx-auto mt-12 p-4 glass-card rounded-2xl">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium text-gray-300">Live Availability</h3>
                <div className="flex gap-2 text-[10px] text-gray-500">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-scout-green"></span> Open</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-700"></span> Taken</span>
                </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
                {slots.map((slot, i) => (
                    <motion.div
                        key={i}
                        className={`w-full aspect-square rounded-md ${slot.status === 'available'
                            ? 'bg-scout-green shadow-[0_0_8px_rgba(16,185,129,0.6)]'
                            : slot.status === 'booked'
                                ? 'bg-gray-700 opacity-50'
                                : 'bg-gray-800 opacity-20'
                            }`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: slot.status === 'available' ? [0.8, 1, 0.8] : 1,
                            scale: 1
                        }}
                        transition={{
                            duration: 2,
                            repeat: slot.status === 'available' ? Infinity : 0,
                            delay: i * 0.02
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
