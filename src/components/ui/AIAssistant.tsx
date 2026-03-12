"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Bot } from 'lucide-react';
import { projects, centralCore } from '@/data/projects';

export default function AIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Greeting, Architect. I am the System Intelligence. How can I assist your exploration of Jay\'s work?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // RAG Simulation
        setTimeout(() => {
            let response = "I'm searching the neural archive... Jay has extensive experience in AI systems. Could you specify which module you'd like to analyze?";

            const query = input.toLowerCase();

            if (query.includes('rt-ica') || query.includes('safety')) {
                response = `RT-ICA (AI Safety Core) is a runtime layer using ${centralCore.stack.join(", ")}. It implements ${centralCore.features?.join(", ")}.`;
            } else {
                const matchedProject = projects.find(p =>
                    query.includes(p.name.toLowerCase()) ||
                    p.id.includes(query) ||
                    p.stack.some(s => query.includes(s.toLowerCase()))
                );

                if (matchedProject) {
                    response = `${matchedProject.name} is a system for ${matchedProject.mission}. It was built using ${matchedProject.stack.join(", ")} and achieved ${matchedProject.achievements[0]}.`;
                }
            }

            const aiMsg = { role: 'assistant', content: response };
            setMessages(prev => [...prev, aiMsg]);
        }, 800);
    };

    return (
        <div className="fixed bottom-8 right-8 z-50 pointer-events-auto">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 w-80 h-96 bg-glass border border-neon-blue/30 flex flex-col shadow-2xl overflow-hidden"
                    >
                        <div className="p-4 border-b border-neon-blue/20 bg-neon-blue/5 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Bot size={18} className="text-neon-blue" />
                                <span className="text-xs font-bold tracking-widest text-white uppercase italic">System Intel</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-neon-blue/60 hover:text-neon-blue">
                                <X size={16} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[10px]">
                            {messages.map((m, i) => (
                                <div key={i} className={`${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                                    <div className={`inline-block p-2 max-w-[80%] ${m.role === 'user'
                                        ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30'
                                        : 'bg-white/5 text-gray-300 border border-white/10'
                                        }`}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-2 bg-black/40 border-t border-white/10 flex gap-2">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask intelligence..."
                                className="flex-1 bg-transparent border-none focus:ring-0 text-[10px] text-white placeholder-white/20 uppercase"
                            />
                            <button onClick={handleSend} className="p-2 text-neon-blue hover:scale-110 transition-transform">
                                <Send size={14} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(77, 243, 255, 0.4)" }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-neon-blue flex items-center justify-center text-dark-bg transition-shadow"
            >
                <MessageSquare size={24} />
            </motion.button>
        </div>
    );
}
