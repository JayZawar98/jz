"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const BOOT_SEQUENCES = [
    "Initializing Neural Interface...",
    "Loading Systems Architect: Jay Zawar",
    "Domains detected:",
    "  > AI Systems",
    "  > Autonomous Agents",
    "  > Vision Intelligence",
    "  > Platform Engineering",
    "Synchronizing HUD...",
    "Powering Central Core..."
];

export default function BootScreen() {
    const [currentLine, setCurrentLine] = useState(0);
    const [showButton, setShowButton] = useState(false);
    const { setBooted } = useAppStore();

    useEffect(() => {
        if (currentLine < BOOT_SEQUENCES.length) {
            const delay = 400 + Math.random() * 600;
            const timer = setTimeout(() => {
                setCurrentLine(prev => prev + 1);
            }, delay);
            return () => clearTimeout(timer);
        } else {
            setShowButton(true);
        }
    }, [currentLine]);

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 flex flex-col items-center justify-center font-mono p-4 overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen pointer-events-none"
                style={{ backgroundImage: 'url(/hud-bg.png)' }}
            />
            <div className="scanline absolute inset-0 opacity-20 pointer-events-none" />

            <div className="w-full max-w-md relative z-10 pointer-events-auto">
                <div className="mb-8 h-48 overflow-hidden">
                    <AnimatePresence mode="popLayout">
                        {BOOT_SEQUENCES.slice(0, currentLine).map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0 }}
                                className="text-neon-blue mb-1"
                            >
                                {line}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {showButton && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(77, 243, 255, 0.5)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setBooted(true)}
                        className="w-full py-4 border-2 border-neon-blue text-neon-blue tracking-widest text-lg font-bold bg-transparent hover:bg-neon-blue/10 transition-all duration-300"
                    >
                        ENTER SYSTEM
                    </motion.button>
                )}
            </div>

            <div className="absolute bottom-4 left-4 text-xs text-neon-blue/40 tracking-tighter">
                SECURE CONNECTION ESTABLISHED // JZ_ARCH_INTEL_v1.0
            </div>
        </div>
    );
}
