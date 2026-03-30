"use client";

import { motion } from "framer-motion";
import { Braces, Bot, Puzzle } from "lucide-react";

const benefits = [
    {
        num: "01",
        badge: "Eficiência",
        icon: Braces,
        titleHighlight: "Arquitetura",
        titleRest: "Plug & Play.",
        description: "Fluxos validados e desenhados para máxima eficiência. É só importar e usar."
    },
    {
        num: "02",
        badge: "Integração",
        icon: Bot,
        titleHighlight: "Focado em",
        titleRest: "Inteligência Artificial.",
        description: "Conecte OpenAI, Gemini ou Claude diretamente ao seu WhatsApp, CRM e e-mail."
    },
    {
        num: "03",
        badge: "Escalabilidade",
        icon: Puzzle,
        titleHighlight: "Flexibilidade",
        titleRest: "Absoluta.",
        description: "Compre a base estruturada e personalize as lógicas conforme a sua empresa cresce."
    }
];

export function Benefits() {
    return (
        <section id="beneficios" className="w-full py-32 bg-[#FDFCED]">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center mb-24">
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#050505] tracking-tighter leading-tight font-medium">
                        Engenharia de automação <br className="hidden md:block" />
                        transformada em arte.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {benefits.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                            className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-black/5 flex flex-col items-center relative overflow-hidden group hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-500"
                        >
                            {/* Top header mimicking the image */}
                            <div className="w-full flex justify-between items-center mb-16">
                                <div className="flex items-baseline gap-1">
                                    <span className="font-display text-xl font-bold text-gray-900 leading-none">{item.num}</span>
                                    <span className="font-sans text-[10px] text-gray-400 font-medium uppercase tracking-widest">Feature</span>
                                </div>
                                <div className="px-4 py-1.5 bg-gray-50 rounded-full border border-black/5 text-[10px] font-sans font-medium text-gray-500 tracking-wider">
                                    {item.badge}
                                </div>
                            </div>

                            {/* Icon Center */}
                            <div className="w-28 h-28 rounded-3xl bg-gradient-to-b from-gray-50 to-gray-100/50 border border-black/[0.03] shadow-inner flex items-center justify-center mb-20 group-hover:scale-105 transition-transform duration-500">
                                <item.icon className="w-12 h-12 text-orange-500 drop-shadow-sm" strokeWidth={1.5} />
                            </div>

                            {/* Text Bottom */}
                            <div className="mt-auto w-full text-left">
                                <h3 className="font-display text-xl md:text-2xl mb-4 tracking-tight">
                                    <span className="font-bold text-gray-900">{item.titleHighlight}</span>{" "}
                                    <span className="text-gray-400">{item.titleRest}</span>
                                </h3>
                                <p className="font-sans text-sm text-gray-500/90 leading-relaxed font-medium max-w-[280px]">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
