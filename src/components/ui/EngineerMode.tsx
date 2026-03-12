"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, ShieldAlert, Cpu, Network } from 'lucide-react';

export default function EngineerMode() {
    const [isActive, setIsActive] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                setIsActive(prev => !prev);
            }
            if (e.key === 'Escape' && isActive) {
                setIsActive(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isActive]);

    if (!isActive || !mounted) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-12 overflow-hidden font-mono">
            <div className="scanline absolute inset-0 opacity-10 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-6xl h-full border-2 border-accent-green/30 bg-black/40 p-8 relative flex flex-col"
            >
                <div className="flex justify-between items-center mb-8 border-b border-accent-green/20 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-accent-green animate-pulse" />
                        <h2 className="text-accent-green text-xl font-bold tracking-[0.3em]">ENGINEER MODE_LEVEL_10</h2>
                    </div>
                    <div className="text-accent-green/40 text-xs">
                        SYSTEM_TIME: {new Date().toLocaleTimeString()} // RECURSION_LIMIT: INF
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-8 flex-1 min-h-0">
                    <div className="space-y-6">
                        <div className="bg-white/5 p-4 border border-white/10">
                            <div className="flex items-center gap-2 text-accent-green text-xs font-bold mb-3">
                                <Cpu size={14} /> SYSTEM_METRICS
                            </div>
                            <div className="space-y-2 text-[10px] text-gray-400">
                                <div className="flex justify-between"><span>CPU_USE</span><span className="text-accent-green">14.2%</span></div>
                                <div className="flex justify-between"><span>MEM_ALLOC</span><span className="text-accent-green">1.2GB</span></div>
                                <div className="flex justify-between"><span>LATENCY</span><span className="text-accent-green">12ms</span></div>
                            </div>
                        </div>

                        <div className="bg-white/5 p-4 border border-white/10 flex-1">
                            <div className="flex items-center gap-2 text-accent-green text-xs font-bold mb-3">
                                <Network size={14} /> NEURAL_PIPELINE
                            </div>
                            <div className="text-[10px] text-gray-400 leading-relaxed">
                                $ init_rag_pipeline --source="jz_docs"<br />
                                $ embedding_dim: 1536 (Ada-002)<br />
                                $ vector_store: FAISS_LOCAL<br />
                                $ status: READY_FOR_INFERENCE
                            </div>
                        </div>
                    </div>

                    <div className="col-span-2 bg-black/60 border border-white/10 p-6 flex flex-col">
                        <div className="flex items-center gap-2 text-accent-green text-xs font-bold mb-4">
                            <Database size={14} /> ARCHITECTURE_SCHEMA: RT-ICA
                        </div>

                        <div className="flex-1 border border-white/5 rounded p-4 relative overflow-hidden">
                            {/* Mock Mermaid style diagram */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                                    <div className="px-4 py-2 border border-accent-green text-accent-green text-xs">REQUEST_INPUT</div>
                                    <div className="h-4 w-[1px] bg-accent-green/30" />
                                    <div className="px-6 py-4 border-2 border-white/20 bg-white/5 text-white text-xs">AI_SAFETY_LAYER (RT-ICA)</div>
                                    <div className="flex gap-4">
                                        <div className="h-[1px] w-12 bg-accent-green/30 self-center" />
                                        <div className="px-4 py-2 border border-red-500/50 text-red-500 text-[10px]">POLICY_VIOLATION</div>
                                    </div>
                                    <div className="h-4 w-[1px] bg-accent-green/30" />
                                    <div className="px-4 py-2 border border-accent-green text-accent-green text-xs">VALIDATED_OUTPUT</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 p-4 bg-accent-green/5 border border-accent-green/20">
                            <h3 className="text-accent-green text-xs font-bold mb-2">ARCH_NOTES:</h3>
                            <p className="text-[10px] text-gray-300 leading-relaxed italic">
                                "The system implements a deterministic policy gating mechanism at the runtime layer. By intercepting model reasoning traces, we ensure zero-shot alignment with enterprise constraints before any token reaches the client. Latency overhead is minimized to &lt;200ms."
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setIsActive(false)}
                    className="mt-8 self-center px-12 py-3 border border-accent-green text-accent-green text-xs tracking-[0.4em] hover:bg-accent-green hover:text-black transition-all"
                >
                    CLOSE_DEBUG_CONSOLE [ESC]
                </button>
            </motion.div>
        </div>
    );
}
