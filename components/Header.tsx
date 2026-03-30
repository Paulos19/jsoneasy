"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function Header() {
    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute top-0 left-0 right-0 z-50 w-full bg-transparent pt-8"
        >
            <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
                {/* Logo Left */}
                <Link href="/" className="flex items-center gap-2 shrink-0">
                    <Image
                        src="/assets/logo.png"
                        alt="JSONeasy Logo"
                        width={160}
                        height={40}
                        className="h-8 w-auto brightness-0 invert opacity-90"
                        priority
                    />
                </Link>

                {/* Links Center */}
                <nav className="hidden lg:flex items-center gap-12 font-display text-[10px] tracking-[0.3em] text-white/50 absolute left-1/2 -translate-x-1/2 uppercase">
                    <Link href="/" className="hover:text-orange-400 hover:drop-shadow-[0_0_10px_rgba(249,115,22,0.8)] transition-all">Início</Link>
                    <Link href="#kits" className="hover:text-orange-400 hover:drop-shadow-[0_0_10px_rgba(249,115,22,0.8)] transition-all">Kits N8N</Link>
                    <Link href="#agentes" className="hover:text-orange-400 hover:drop-shadow-[0_0_10px_rgba(249,115,22,0.8)] transition-all">Agentes IA</Link>
                    <Link href="#personalizado" className="hover:text-orange-400 hover:drop-shadow-[0_0_10px_rgba(249,115,22,0.8)] transition-all">Sob Medida</Link>
                </nav>

                {/* CTA Right */}
                <div className="flex items-center shrink-0">
                    <Link
                        href="#loja"
                        className="px-6 py-2.5 rounded-full text-[10px] font-display tracking-[0.2em] text-orange-400 uppercase border border-orange-500/40 hover:bg-orange-500/20 hover:border-orange-400 transition-all shadow-[0_0_15px_rgba(249,115,22,0.15)] flex items-center gap-2"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                        Acessar Loja
                    </Link>
                </div>
            </div>
        </motion.header>
    );
}
