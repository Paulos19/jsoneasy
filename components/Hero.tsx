"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";

export function Hero() {
    return (
        <section className="relative w-full h-screen bg-[#050505] selection:bg-orange-500 selection:text-white flex items-center justify-center overflow-hidden">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                suppressHydrationWarning
                className="absolute inset-0 w-full h-full object-cover scale-[1.05] opacity-80"
                src="https://t3gjojcefp.ufs.sh/f/zz8Pp2oohfEPv59trUiH38uelZM1tgVbWkS42CjomUvaDrIG"
            />

            {/* Sci-Fi Lighting Gradients */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.15)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505] pointer-events-none" />

            {/* Responsive Content Container */}
            <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full h-full flex flex-col justify-center">

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-10 shadow-2xl">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                        <span className="text-[9px] font-sans text-white/70 tracking-[0.3em] uppercase font-bold">M-01 // NEURAL CORE</span>
                    </div>

                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white/90 leading-[1.05] tracking-wide mb-8 uppercase drop-shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                        LAYER-X // <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
                            NEURAL INTERFACE
                        </span>
                    </h1>

                    <p className="font-sans text-lg md:text-xl text-gray-400 leading-relaxed font-light tracking-widest max-w-xl mb-12 drop-shadow-md">
                        Combine a potência do N8N com inteligência neural avançada.
                        Dê vida aos seus Agentes de IA com a precisão de um protocolo mainframe.
                        Escalabilidade absoluta em tempo real.
                    </p>

                    <div className="flex items-center gap-8">
                        <Link
                            href="#kits"
                            className="group flex items-center gap-3 px-10 py-4 rounded-full bg-orange-600 text-black font-display tracking-[0.2em] text-[10px] uppercase transition-all shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:shadow-[0_0_50px_rgba(249,115,22,0.6)] hover:bg-orange-500 scale-100 hover:scale-105"
                        >
                            Inicializar Fluxo
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="#loja"
                            className="font-display text-[9px] tracking-[0.4em] text-white/30 hover:text-white transition-colors uppercase border-b border-transparent hover:border-white/20 pb-1"
                        >
                            Operações de Nível 1
                        </Link>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
