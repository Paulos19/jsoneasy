"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function HowItWorks() {
    return (
        <section id="como-funciona" className="relative w-full py-32 bg-[#050505] overflow-hidden text-white/90 border-t border-white/5">
            {/* Huge Background Text for Sci-Fi vibe */}
            <h2 className="absolute top-0 md:-top-10 left-4 md:left-20 text-[15vw] font-display tracking-tighter text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap">
                MECÂNICA
            </h2>
            <h2 className="absolute bottom-10 right-4 md:right-20 text-[15vw] font-display tracking-tighter text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap">
                NEURAL
            </h2>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="max-w-4xl mx-auto text-center mb-16 lg:mb-24"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 backdrop-blur-md mb-6">
                        <Sparkles className="w-3 h-3 text-orange-500" />
                        <span className="text-[9px] font-sans text-orange-400 tracking-[0.2em] uppercase font-medium">Como Funciona</span>
                    </div>
                    <h2 className="font-display font-medium text-4xl md:text-6xl tracking-widest text-white mb-6 uppercase">
                        A Engenharia Por Trás Da <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-300">
                            Nossa Automação
                        </span>
                    </h2>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto h-auto lg:h-[650px]">

                    {/* Column 1: Left Tall */}
                    <div className="flex flex-col gap-6 h-full">
                        <BentoCard
                            title="Automação Inteligente"
                            description="Nossa arquitetura conecta modelos de IA modernos para detectar padrões de ineficiência, reordenando processos para proteger sua operação de gargalos."
                            delay={0.1}
                            className="flex-1"
                            videoUrl="https://t3gjojcefp.ufs.sh/f/zz8Pp2oohfEPfulagniGUHeqarAlj49FtbOnRdPgXNpxSKMI"
                        />
                    </div>

                    {/* Column 2: Center Stack (Two equal squares) */}
                    <div className="flex flex-col gap-6 h-full">
                        <BentoCard
                            title="Acesso Simplificado"
                            description="Acesse fluxos complexos do N8N com a simplicidade do Web2 e a segurança do Web3 via sua conta principal."
                            delay={0.2}
                            className="flex-1"
                            videoUrl="https://t3gjojcefp.ufs.sh/f/zz8Pp2oohfEPvhemLV3iH38uelZM1tgVbWkS42CjomUvaDrI"
                        />
                        <BentoCard
                            title="Privacidade Seletiva"
                            description="Conduza transações e operações de dados de forma privada, mantendo a conformidade e a auditoria intactas."
                            delay={0.3}
                            className="flex-1"
                            videoUrl="https://t3gjojcefp.ufs.sh/f/zz8Pp2oohfEPnmkmQP3uijT4pY7GEvUXzJW56ln23tgoOIqw"
                        />
                    </div>

                    {/* Column 3: Right Stack (Top narrow, Bottom tall) */}
                    <div className="flex flex-col gap-6 h-full">
                        <BentoCard
                            title="Processo de Implementação"
                            description="Nosso sistema se integra perfeitamente com todas as stacks operacionais."
                            delay={0.4}
                            className="lg:h-[260px]"
                            videoUrl="https://t3gjojcefp.ufs.sh/f/zz8Pp2oohfEPwyexDRYtCTgBVzhLYpnfRlJNvyAQbk8q5X27"
                        />
                        <BentoCard
                            title="Escudo de Contratos"
                            description="Nossa IA escaneia integrações e payloads de API em busca de vulnerabilidades, alertando sobre riscos antes da execução."
                            delay={0.5}
                            className="flex-1"
                            videoUrl="https://t3gjojcefp.ufs.sh/f/zz8Pp2oohfEPiXzVz6EduTSOPZKh47Xgej6IoHw5LcAYEVF2"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}

function BentoCard({ title, description, className, delay, videoUrl }: { title: string, description: string, className?: string, delay: number, videoUrl?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay, duration: 0.6, ease: "easeOut" }}
            className={`relative rounded-3xl border border-white/[0.08] bg-[#0a0a0a] overflow-hidden flex flex-col group hover:border-orange-500/30 transition-all duration-500 shadow-2xl ${className}`}
        >
            {/* Ambient Glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[80px] group-hover:bg-orange-500/10 transition-colors duration-700 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/5 blur-[80px] group-hover:bg-red-500/10 transition-colors duration-700 pointer-events-none" />

            {/* Background Video */}
            {videoUrl && (
                <div className="absolute inset-0 z-0 overflow-hidden mix-blend-screen">
                    <video
                        src={videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        suppressHydrationWarning
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    {/* Dark gradient mapping to ensure text readability at the bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
                </div>
            )}

            {/* Text Content */}
            <div className="relative z-20 px-8 pb-10 pt-32 flex flex-col mt-auto text-center items-center justify-end h-full">
                <h3 className="text-lg md:text-xl font-display text-white/90 mb-3 tracking-wide">{title}</h3>
                <p className="text-white/40 text-xs md:text-sm leading-relaxed font-sans max-w-[280px]">
                    {description}
                </p>
            </div>
        </motion.div>
    )
}
