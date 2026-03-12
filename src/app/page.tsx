"use client";

import { useAppStore } from '@/store/useAppStore';
import BootScreen from '@/components/ui/BootScreen';
import World from '@/components/three/World';
import ProjectPanel from '@/components/ui/ProjectPanel';
import AIAssistant from '@/components/ui/AIAssistant';
import EngineerMode from '@/components/ui/EngineerMode';
import { motion, AnimatePresence } from 'framer-motion';
import { MousePointer2, Settings, Terminal, Shield } from 'lucide-react';

export default function Home() {
  const { isBooted, viewMode, setSelectedProject } = useAppStore();

  return (
    <main className="relative w-screen h-screen bg-[#050510] overflow-hidden">
      {!isBooted ? (
        <BootScreen />
      ) : (
        <>
          <World />
          <ProjectPanel />
          <AIAssistant />
          <EngineerMode />

          {/* Main Overlay HUD */}
          <div className="absolute inset-0 pointer-events-none p-8 flex flex-col justify-between">
            {/* Top HUD */}
            <div className="flex justify-between items-start">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-black text-white tracking-tighter glow-blue"
                >
                  SYSTEMS ARCHITECT
                </motion.h1>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-1 bg-neon-blue mt-1"
                />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 1 }}
                  className="text-neon-blue font-mono text-xs mt-2"
                >
                  AUTHENTICATED: JAY ZAWAR // LEVEL 9 CLEARANCE
                </motion.p>
              </div>

              <div className="pointer-events-auto flex gap-4">
                <button className="p-3 border border-white/10 bg-white/5 text-white/40 hover:text-white transition-colors">
                  <Terminal size={20} />
                </button>
                <button className="p-3 border border-white/10 bg-white/5 text-white/40 hover:text-white transition-colors">
                  <Settings size={20} />
                </button>
              </div>
            </div>

            {/* Bottom HUD */}
            <div className="flex justify-between items-end">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-neon-blue/40 text-[10px] uppercase tracking-[0.3em] font-mono">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                    Neural Link Active
                  </div>
                  <div>Coord: 34.0522° N, 118.2437° W</div>
                </div>

                {viewMode === 'system' && (
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => setSelectedProject(null)}
                    className="pointer-events-auto flex items-center gap-3 px-6 py-3 border border-neon-blue text-neon-blue hover:bg-neon-blue/10 transition-all font-bold text-xs tracking-[0.2em]"
                  >
                    <MousePointer2 size={16} />
                    RETURN TO HUB [ESC]
                  </motion.button>
                )}
              </div>

              <div className="text-right">
                <div className="text-neon-purple text-xs font-bold tracking-widest uppercase mb-2">
                  System Status
                </div>
                <div className="flex gap-1 justify-end">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className={`w-1 h-4 ${i < 5 ? 'bg-neon-blue shadow-[0_0_5px_#4df3ff]' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Safety Banner */}
          <div className="absolute top-1/2 -translate-y-1/2 left-8 pointer-events-none">
            <div className="rotate-90 origin-left flex items-center gap-4 text-white/10 text-6xl font-black uppercase tracking-tighter">
              <Shield size={60} className="fill-white/5" />
              Safety Core
            </div>
          </div>
        </>
      )}
    </main>
  );
}
