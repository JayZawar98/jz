"use client";

import { motion, AnimatePresence, animate } from 'framer-motion';
import { X, Cpu, Target, Layers, Trophy, Activity } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useEffect, useState } from 'react';

const AnimatedCounter = ({ value }: { value: string }) => {
    const [count, setCount] = useState(0);
    const target = parseFloat(value.replace(/[^0-9.]/g, '')) || 0;
    const suffix = value.replace(/[0-9.]/g, '');

    useEffect(() => {
        const controls = animate(0, target, {
            duration: 2,
            onUpdate: (v) => setCount(v)
        });
        return () => controls.stop();
    }, [target]);

    return (
        <span>
            {target % 1 === 0 ? Math.round(count) : count.toFixed(1)}
            {suffix}
        </span>
    );
};

export default function ProjectPanel() {
    const { selectedProject, setSelectedProject } = useAppStore();
    const [isInitializing, setIsInitializing] = useState(true);

    useEffect(() => {
        if (selectedProject) {
            setIsInitializing(true);
            const timer = setTimeout(() => setIsInitializing(false), 1500);
            return () => clearTimeout(timer);
        }
    }, [selectedProject]);

    if (!selectedProject) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, x: 400 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 400 }}
                className="fixed top-8 right-8 bottom-8 w-[450px] bg-glass p-8 border-l-4 border-neon-blue z-40 overflow-y-auto"
            >
                <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 text-neon-blue hover:rotate-90 transition-transform duration-300"
                >
                    <X size={24} />
                </button>

                {isInitializing ? (
                    <div className="h-full flex flex-col items-center justify-center space-y-4">
                        <Activity className="text-neon-blue animate-pulse" size={48} />
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="text-neon-blue font-mono text-sm tracking-[0.5em]"
                        >
                            SYSTEM INITIALIZING...
                        </motion.div>
                    </div>
                ) : (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            visible: { transition: { staggerChildren: 0.1 } }
                        }}
                        className="space-y-8"
                    >
                        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                            <h2 className="text-3xl font-black text-neon-blue tracking-tighter mb-2 glow-blue">
                                {selectedProject.name.toUpperCase()}
                            </h2>
                            <div className="h-1 w-24 bg-neon-blue shadow-[0_0_10px_#4df3ff]" />
                        </motion.div>

                        <motion.section variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                            <div className="flex items-center gap-2 mb-3 text-neon-purple uppercase text-xs font-bold tracking-widest">
                                <Target size={14} />
                                Mission
                            </div>
                            <p className="text-gray-300 leading-relaxed italic">
                                "{selectedProject.mission}"
                            </p>
                        </motion.section>

                        <motion.section variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                            <div className="flex items-center gap-2 mb-3 text-neon-purple uppercase text-xs font-bold tracking-widest">
                                <Cpu size={14} />
                                Tech Stack
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.stack.map(tech => (
                                    <span key={tech} className="px-3 py-1 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-xs font-mono uppercase">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.section>

                        <motion.section variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                            <div className="flex items-center gap-2 mb-3 text-accent-green uppercase text-xs font-bold tracking-widest">
                                <Trophy size={14} />
                                Achievements
                            </div>
                            <ul className="space-y-4">
                                {selectedProject.achievements.map((achievement, i) => (
                                    <li key={i} className="flex flex-col gap-1 text-sm text-gray-300">
                                        <div className="flex items-start gap-2">
                                            <span className="text-accent-green text-[10px] mt-1.5 font-black">▶</span>
                                            <div className="text-white font-bold text-lg">
                                                {achievement.split(/([0-9.]+)/).map((part, index) =>
                                                    /^[0-9.]+$/.test(part) ? (
                                                        <AnimatedCounter key={index} value={part + (achievement.split(part)[1]?.split(" ")[0] || "")} />
                                                    ) : part.includes("%") || part.includes("s") ? null : part
                                                )}
                                                {/* Fallout to manual if split is too complex, but this covers basic cases like "9 languages" or "40% reduction" */}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.section>

                        <motion.div
                            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                            className="pt-8 flex gap-4"
                        >
                            <button className="flex-1 py-3 border border-neon-blue text-neon-blue text-xs font-bold tracking-widest hover:bg-neon-blue/10 transition-colors uppercase">
                                View Specs
                            </button>
                            <button className="flex-1 py-3 bg-neon-blue text-dark-bg text-xs font-bold tracking-widest hover:brightness-110 transition-all uppercase shadow-[0_0_20px_rgba(77,243,255,0.4)]">
                                Launch Module
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
