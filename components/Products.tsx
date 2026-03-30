"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useState } from "react";

const categories = [
    "Vendas B2B",
    "Qualificação de Leads",
    "Social Media",
    "Integração de CRM"
];

const products = [
    {
        title: "Enriquecimento de Leads com IA.",
        subtitle: "Captura do LinkedIn > Análise de IA > Envio para HubSpot",
    },
    {
        title: "Agente de Qualificação (WhatsApp).",
        subtitle: "Chatbot autônomo conectado ao N8N para agendar reuniões",
    },
    {
        title: "Follow-up Automático Multicanal.",
        subtitle: "Cadência de e-mails e mensagens baseada no comportamento do lead",
    }
];

export function Products() {
    const [activeCat, setActiveCat] = useState(categories[0]);

    return (
        <section id="produtos" className="relative w-full pt-32 pb-40 bg-[#050505] overflow-hidden text-white/90">
            {/* Animated Background Gradients */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_0%_0%,rgba(249,115,22,0.08)_0%,transparent_40%)] pointer-events-none mix-blend-screen" />
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_100%_100%,rgba(217,119,6,0.05)_0%,transparent_40%)] pointer-events-none mix-blend-screen" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* FEATURED BANNER (Like the Top of the Image) */}
                <div className="relative w-full min-h-[60vh] lg:min-h-[70vh] rounded-[3rem] border border-white/5 bg-[#0a0a0a] flex items-center justify-center overflow-hidden mb-32 group shadow-2xl">

                    {/* Huge Text Background */}
                    <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] font-display tracking-tighter text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap z-0">
                        JSONEASY
                    </h2>

                    <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between p-10 lg:p-20">

                        <div className="md:w-[45%] mb-16 md:mb-0 relative z-20">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-md mb-8">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                                <span className="text-[10px] font-sans text-orange-400 tracking-[0.2em] uppercase font-medium">Lançamento Exclusivo</span>
                            </div>
                            <h3 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mb-6 tracking-tight leading-[1.05] drop-shadow-lg">
                                Agente <br /> de Vendas <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Pro</span>
                            </h3>
                            <p className="font-sans text-base md:text-lg text-white/50 mb-10 max-w-md leading-relaxed">
                                Venda 24/7 com nosso novo fluxo integrado ChatGPT-4o e N8N. Automação autônoma que responde, qualifica e agenda direto no calendário do seu time.
                            </p>
                            <button className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-black font-display tracking-[0.1em] text-xs uppercase hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                                <ShoppingBag className="w-4 h-4" />
                                Garantir Acesso
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        {/* Image/Product Placeholder Layered (Mocking the backpack overlapping text) */}
                        <div className="md:w-1/2 relative flex justify-end items-center h-full">
                            <div className="w-[280px] h-[380px] md:w-[420px] md:h-[520px] rounded-3xl bg-gradient-to-tr from-white/5 to-white/10 border border-white/10 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-700 flex items-center justify-center z-10">
                                <div className="text-white/20 font-display uppercase tracking-[0.2em] text-[10px] border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">[ Imagem do Fluxo ]</div>
                                <div className="absolute inset-0 bg-orange-500/10 blur-[100px] rounded-full mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>

                            {/* Thumbnails to mimic the image layout */}
                            <div className="hidden lg:flex flex-col gap-4 absolute -right-12 top-1/2 -translate-y-1/2 z-20">
                                <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer text-white/20 text-[10px] font-display tracking-widest uppercase">Thumb 1</div>
                                <div className="w-20 h-20 rounded-2xl bg-[#0a0a0a] border border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.15)] ring-1 ring-orange-500/50 backdrop-blur-md flex items-center justify-center text-orange-500/60 text-[10px] font-display tracking-widest uppercase">Ativa</div>
                                <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer text-white/20 text-[10px] font-display tracking-widest uppercase">Thumb 3</div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* POPULAR FLOWS GRID */}
                <div className="flex flex-col max-w-6xl mx-auto">
                    <h2 className="font-display text-3xl md:text-5xl text-white tracking-widest uppercase mb-12 drop-shadow-sm">
                        Nossos Fluxos <br className="md:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Mais Populares</span>
                    </h2>

                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                        {/* Sidebar */}
                        <div className="lg:w-1/4">
                            <div className="flex lg:flex-col gap-3 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
                                {categories.map((cat, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveCat(cat)}
                                        className={`text-left px-6 py-4 rounded-2xl font-sans text-sm tracking-wide transition-all whitespace-nowrap min-w-fit lg:min-w-0
                                           ${activeCat === cat
                                                ? 'bg-white/10 text-white border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.03)]'
                                                : 'text-white/40 hover:text-white hover:bg-white/5 border border-transparent'
                                            }
                                       `}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className="lg:w-3/4">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map((prod, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="group flex flex-col rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 overflow-hidden cursor-pointer"
                                    >
                                        {/* Image Placeholder */}
                                        <div className="w-full h-56 bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center border-b border-white/5 group-hover:border-white/10 transition-colors">
                                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            <span className="text-white/20 text-[10px] font-display tracking-[0.2em] uppercase relative z-10 border border-white/10 px-4 py-2 rounded-full">[ Thumbnail ]</span>
                                        </div>

                                        <div className="p-6 md:p-8 flex flex-col flex-1">
                                            <h4 className="font-display text-lg text-white mb-3 tracking-wide">{prod.title}</h4>
                                            <p className="font-sans text-xs text-white/40 mb-8 flex-1 leading-relaxed">
                                                {prod.subtitle}
                                            </p>
                                            <div className="flex items-center gap-2 text-[10px] font-display tracking-[0.15em] uppercase text-orange-500/70 group-hover:text-orange-400 transition-colors mt-auto">
                                                Ver Detalhes
                                                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
