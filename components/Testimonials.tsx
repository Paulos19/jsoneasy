"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "Dr. Ares Nova",
        role: "Engenheiro de IA",
        company: "Cosmic Dynamics Ltd.",
        text: "O 'Enriquecimento de Leads com IA' do JSONeasy transformou nosso funil de vendas. Integramos o fluxo diretamente ao nosso CRM e OpenAI em minutos. Pulei semanas de desenvolvimento complexo e agora temos dados de lead precisos e automatizados. Protocolo verificado.",
        accent1: "VERIFIED SEC-CODE: [OK]",
        accent2: "TIMESTAMP: [2026.10.12]"
    },
    {
        name: "Equipe de Suporte",
        role: "CyberLink Solutions",
        company: "Tech Corp",
        text: "Nosso chatbot de suporte baseado no 'Agente de Qualificação (WhatsApp)' é imbatível. Resolve 90% dos tickets de nível 1 instantaneamente. A estrutura JSON plug-and-play do JSONeasy nos permitiu personalizar os prompts em tempo recorde. Altamente recomendado para missões críticas.",
        accent1: "SYSTEM CHECK: [OPTIMIZED]",
        accent2: "TIMESTAMP: [2026.10.15]"
    },
    {
        name: "Dep. de Marketing",
        role: "Solara Networks",
        company: "Future Marketing S.",
        text: "O 'Follow-up Automático Multicanal' do JSONeasy é o segredo de nossos clientes B2B para fechar mais negócios. Criamos cadências de contato em minutos que antes levavam horas. É a automação de IA levada a sério. Solução de nível de mainframe.",
        accent1: "DEP: [MARKETING]",
        accent2: "TIMESTAMP: [2026.10.18]"
    }
];

const CyberAvatar = () => (
    <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-white/20 bg-gradient-to-br from-[#111] to-[#050505] flex items-center justify-center shrink-0 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)]">
        <svg viewBox="0 0 100 100" className="w-[120%] h-[120%] opacity-90 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            {/* Hexagon Base */}
            <polygon points="50,15 80,35 80,65 50,85 20,65 20,35" fill="none" stroke="#374151" strokeWidth="2" />
            {/* Inner Tech Details */}
            <polygon points="50,25 70,40 70,60 50,75 30,60 30,40" fill="rgba(249,115,22,0.05)" stroke="#4b5563" strokeWidth="1" />
            {/* The Glowing Eye */}
            <circle cx="50" cy="50" r="8" fill="#f97316" className="animate-pulse" />
            {/* Cyber pupil */}
            <circle cx="50" cy="50" r="3" fill="#000" />
            {/* Subtle Watermark */}
            <text x="50" y="94" fontSize="10" fill="#f97316" textAnchor="middle" className="font-display opacity-30 tracking-widest">JSO</text>
        </svg>
    </div>
);

export function Testimonials() {
    return (
        <section id="depoimentos" className="relative w-full py-32 bg-[#08080a] overflow-hidden border-t border-white/5">
            {/* Animated Metallic & Cyberpunk Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Dark Metallic Texture Base */}
                <div className="absolute inset-0 bg-[#08080a] opacity-90" />
                <div className="absolute inset-0 bg-[linear-gradient(45deg,#050505_25%,#111111_50%,#050505_75%)] bg-[length:400%_400%] animate-[gradient_15s_linear_infinite] opacity-40 mix-blend-overlay" />

                {/* Neon Lighting Accents */}
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full" />
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-500/5 blur-[150px] rounded-full" />

                {/* Subtle Circuit Patterns */}
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 opacity-10">
                    <pattern id="circuit-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                        <path d="M 0 60 L 40 60 L 60 40 L 120 40 M 60 40 L 60 0 M 40 60 L 40 120" fill="none" stroke="#f97316" strokeWidth="0.5" />
                        <circle cx="40" cy="60" r="2" fill="#f97316" />
                        <circle cx="60" cy="40" r="2" fill="#f97316" />
                    </pattern>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit-pattern)" />
                </svg>

                {/* Glowing Fiber Optic Cables (Animated using Framer Motion SVG paths) */}
                <svg width="100%" height="100%" viewBox="0 0 1000 400" preserveAspectRatio="none" className="absolute inset-0 opacity-40 mix-blend-screen">
                    <defs>
                        <linearGradient id="orange-cable" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
                            <stop offset="50%" stopColor="#f97316" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="blue-cable" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* Cable 1: Orange */}
                    <motion.path
                        d="M -200 150 Q 300 350 700 150 T 1200 250"
                        fill="none"
                        stroke="url(#orange-cable)"
                        strokeWidth="1.5"
                        strokeDasharray="20 40"
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: -1000 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Cable 2: Purple/Blue */}
                    <motion.path
                        d="M -200 250 Q 200 50 600 250 T 1200 150"
                        fill="none"
                        stroke="url(#blue-cable)"
                        strokeWidth="1"
                        strokeDasharray="15 30"
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: 1000 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    />
                </svg>
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full h-full flex flex-col">

                {/* Header Title with Logo aesthetic */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-20 max-w-4xl mx-auto"
                >
                    <h2 className="font-display text-3xl md:text-5xl text-white tracking-widest uppercase leading-tight drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                        PROTOCOLO: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">JSONeasy</span><br />
                        <span className="text-xl md:text-3xl text-white/50">O que dizem nossos construtores</span>
                    </h2>
                </motion.div>

                {/* Testimonials Grid (3 Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {testimonials.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: idx * 0.15, duration: 0.5 }}
                            className="group relative rounded-2xl bg-[#0a0b0e]/70 backdrop-blur-xl border-t border-l border-white/10 border-b border-r border-black/50 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.02)] p-8 flex flex-col overflow-hidden hover:-translate-y-2 transition-transform duration-500"
                        >
                            {/* Beveled Top Neon Accent */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent opacity-50 group-hover:opacity-100 group-hover:via-orange-400 transition-all duration-500" />

                            {/* Client Identification Header */}
                            <div className="flex items-center gap-4 mb-8">
                                <CyberAvatar />
                                <div className="flex flex-col">
                                    <h4 className="font-display text-white text-base tracking-wide drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">{item.name}</h4>
                                    <p className="font-mono text-xs text-orange-400/80">{item.role}</p>
                                    <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{item.company}</p>
                                </div>
                            </div>

                            {/* Testimonial Copy with Terminal/Glitch styling */}
                            <div className="relative flex-1">
                                <Quote className="absolute -top-4 -left-3 w-10 h-10 text-orange-500/10 rotate-180" />
                                <p className="font-mono text-sm leading-loose text-gray-300 relative z-10 [text-shadow:_0_0_4px_rgba(209,213,219,0.3)]">
                                    <span className="text-orange-500/80 font-display text-xl mr-1">"</span>
                                    {item.text}
                                    <span className="text-orange-500/80 font-display text-xl ml-1">"</span>
                                </p>
                            </div>

                            {/* UI Cyber Accents -> Bottom Status Bar */}
                            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center font-mono text-[9px] text-gray-500 uppercase tracking-widest">
                                <div className="flex items-center gap-2 group-hover:text-green-400/80 transition-colors">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]" />
                                    {item.accent1}
                                </div>
                                <div className="group-hover:text-orange-400/80 transition-colors">
                                    {item.accent2}
                                </div>
                            </div>

                            {/* Corner Screws/Rivets Details */}
                            <div className="absolute top-3 left-3 w-1 h-1 rounded-full bg-white/20 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]" />
                            <div className="absolute top-3 right-3 w-1 h-1 rounded-full bg-white/20 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]" />
                            <div className="absolute bottom-3 left-3 w-1 h-1 rounded-full bg-white/20 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]" />
                            <div className="absolute bottom-3 right-3 w-1 h-1 rounded-full bg-white/20 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]" />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
