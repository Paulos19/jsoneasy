"use client";

import { motion } from "framer-motion";
import { Terminal, Globe, Cpu, Mail, Database } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Footer() {
    const [email, setEmail] = useState("");

    const links = {
        plataforma: ["Fluxos Prontos", "Documentação API", "Integrações N8N", "Status do Sistema"],
        recursos: ["Central de Ajuda", "Tutoriais em Vídeo", "Comunidade Discord", "Changelog"],
        empresa: ["Sobre Nós", "Carreiras", "Contato Open Source", "Parceiros"],
        legal: ["Termos de Serviço", "Política de Privacidade", "DPA"]
    };

    return (
        <footer className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex flex-col border-t border-white/10 pt-20">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                    backgroundSize: "50px 50px"
                }}
            />
            {/* Radial Glow tracing animation */}
            <motion.div
                animate={{
                    x: [0, 600, 0, -600, 0],
                    y: [0, 300, -300, 0, 0],
                    scale: [1, 1.2, 1]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none z-0"
            />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none z-0" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10 flex-1 flex flex-col pt-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 mb-32">

                    {/* Left Column: Brand & Terminal Input */}
                    <div className="lg:col-span-5 flex flex-col pr-0 lg:pr-10">
                        <div className="flex items-center gap-3 mb-8">
                            <Database className="w-8 h-8 text-orange-500" />
                            <span className="font-display text-2xl tracking-widest text-white">JSON<span className="text-orange-500">easy</span></span>
                        </div>
                        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed mb-12 max-w-md">
                            A infraestrutura definitiva para automação de agentes de IA e operações em escala. O poder do N8N totalmente masterizado e simplificado.
                        </p>

                        <div className="mt-auto">
                            <h4 className="font-mono text-[10px] text-orange-500/80 uppercase tracking-[0.2em] mb-4">Inicializar Protocolo de Rede:</h4>

                            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center w-full max-w-md bg-black/60 border border-white/10 rounded-lg overflow-hidden group focus-within:border-orange-500/50 focus-within:shadow-[0_0_20px_rgba(249,115,22,0.2)] transition-all">
                                <div className="pl-4 pr-3 text-orange-500 font-mono text-sm flex items-center pt-1 animate-pulse">{`>`}</div>
                                <input
                                    type="email"
                                    placeholder="seu@terminal.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="flex-1 bg-transparent py-4 text-sm font-mono text-white placeholder-gray-600 focus:outline-none"
                                />
                                <button type="submit" className="px-6 py-4 bg-white/5 hover:bg-orange-500 hover:text-black text-orange-500 font-mono text-xs uppercase tracking-widest transition-colors border-l border-white/10 group-focus-within:border-orange-500/50">
                                    [ ENTRAR ]
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Right Columns: Links */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-6 mt-10 lg:mt-0">
                        {Object.entries(links).map(([category, items], idx) => (
                            <div key={idx} className="flex flex-col">
                                <h4 className="font-mono text-[10px] md:text-xs text-white uppercase tracking-[0.15em] mb-6 border-b border-white/20 pb-4 inline-block">
                                    {category}
                                </h4>
                                <ul className="flex flex-col gap-5">
                                    {items.map((link, linkIdx) => (
                                        <li key={linkIdx}>
                                            <Link href="#" className="group flex items-center font-sans text-sm text-gray-400 hover:text-orange-400 transition-colors">
                                                <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs mr-2 font-mono text-orange-500">{`>`}</span>
                                                {link}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Bottom / Giant Logo */}
                <div className="mt-auto flex flex-col items-center justify-center relative overflow-hidden">

                    <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 border-t border-white/5 pt-10 pb-8">
                        <div className="font-mono text-[10px] md:text-xs text-gray-500 tracking-wider">
                            &copy; 2026 JSONeasy Systems. All rights reserved. <span className="text-orange-500 ml-4 hidden md:inline-block">SYS.OP: ONLINE</span>
                        </div>
                        <div className="flex gap-6">
                            <a href="#" className="text-gray-500 hover:text-orange-500 hover:-translate-y-1 transition-all"><Globe className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-500 hover:text-orange-500 hover:-translate-y-1 transition-all"><Cpu className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-500 hover:text-orange-500 hover:-translate-y-1 transition-all"><Mail className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-500 hover:text-orange-500 hover:-translate-y-1 transition-all"><Terminal className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Giant Text Infinite Marquee */}
                    <div className="w-full relative flex items-center overflow-hidden h-[18vw] min-h-[120px] pointer-events-none mt-4 md:mt-8">
                        <motion.div
                            animate={{ x: [0, "-50%"] }}
                            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            className="flex whitespace-nowrap"
                        >
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="flex items-center shrink-0">
                                    {/* Filled & Stroked */}
                                    <span
                                        className="font-display text-[18vw] xl:text-[14vw] font-black tracking-widest leading-none text-transparent bg-clip-text bg-gradient-to-b from-orange-500/40 to-transparent px-8 select-none"
                                        style={{ WebkitTextStroke: "1px rgba(249, 115, 22, 0.3)" }}
                                    >
                                        JSONEASY
                                    </span>
                                    {/* Stroke Only */}
                                    <span
                                        className="font-display text-[18vw] xl:text-[14vw] font-black tracking-widest leading-none text-transparent px-8 select-none opacity-50"
                                        style={{ WebkitTextStroke: "1px rgba(249, 115, 22, 0.2)" }}
                                    >
                                        JSONEASY
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>

            </div>
        </footer>
    );
}
