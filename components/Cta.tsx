"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

export function Cta() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loading, setLoading] = useState(true);

    const frameCount = 288;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const currentIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

    // Button fades in at the very end
    const buttonOpacity = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const buttonY = useTransform(scrollYProgress, [0.8, 0.9, 1], [50, 0, 0]);
    const buttonPointerEvents = useTransform(scrollYProgress, [0.8, 0.85], ["none", "auto"]);

    // Text fades out at the end
    const textOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.7, 0.8], [0, 1, 1, 0]);
    const textY = useTransform(scrollYProgress, [0.1, 0.2, 0.7, 0.8], [50, 0, 0, -50]);

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new window.Image();
            const frameNum = i.toString().padStart(3, '0');
            img.src = `/assets/banner/ezgif-frame-${frameNum}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setLoading(false);
                    if (canvasRef.current && loadedImages[0]) {
                        drawOnCanvas(loadedImages[0]);
                    }
                }
            };
            img.onerror = () => {
                // If it fails, pretend it loaded to avoid stalling
                loadedCount++;
                if (loadedCount === frameCount) setLoading(false);
            }
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const drawOnCanvas = (img: HTMLImageElement) => {
        const canvas = canvasRef.current;
        if (!canvas || !img || !img.complete) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Size matching from Hero modifications to avoid upscale issues
        const scale = 1.04;
        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;

        const offsetX = (canvas.width - drawWidth) / 2;
        const offsetY = (canvas.height - drawHeight) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useEffect(() => {
        const unsubscribe = currentIndex.on("change", (latest) => {
            const index = Math.min(frameCount - 1, Math.max(0, Math.floor(latest) - 1));
            if (images[index] && images[index].complete && images[index].naturalWidth > 0) {
                requestAnimationFrame(() => drawOnCanvas(images[index]));
            }
        });

        const handleResize = () => {
            const index = Math.min(frameCount - 1, Math.max(0, Math.floor(currentIndex.get()) - 1));
            if (images[index] && images[index].complete && images[index].naturalWidth > 0) {
                drawOnCanvas(images[index]);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [currentIndex, images]);

    return (
        <section id="cta" ref={containerRef} className="relative w-full h-[400vh] bg-[#050505] selection:bg-orange-500 selection:text-white border-t border-white/5">
            <div className="sticky top-0 w-full h-screen overflow-hidden">
                <canvas
                    ref={canvasRef}
                    suppressHydrationWarning
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}
                />

                {loading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]">
                        <div className="w-8 h-8 border-2 border-orange-500/20 border-t-orange-500 rounded-full animate-spin mb-4" />
                        <span className="font-display text-orange-500/70 text-xs tracking-widest uppercase animate-pulse">Iniciando Descompressão Visual...</span>
                    </div>
                )}

                {/* Dark Vignette to make text readable */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.8)_100%)] pointer-events-none" />
                <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-90 pointer-events-none" />

                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none p-6">

                    {/* Floating Title (appears and disappears before end) */}
                    <motion.div
                        style={{ opacity: textOpacity, y: textY }}
                        className="text-center max-w-4xl absolute top-1/3 -translate-y-1/2"
                    >
                        <h2 className="font-display text-4xl md:text-6xl text-white mb-6 tracking-widest uppercase drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                            Pronto para a <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Era da Automação?</span>
                        </h2>
                        <p className="font-sans text-xl text-white/80 drop-shadow-md">
                            Mergulhe no futuro e aplique inteligência nos processos que sustentam sua empresa.
                        </p>
                    </motion.div>

                    {/* Cyberpunk Button & Final text (Appears at the very end) */}
                    <motion.div
                        style={{ opacity: buttonOpacity, y: buttonY, pointerEvents: buttonPointerEvents as any }}
                        className="text-center mt-auto mb-32 flex flex-col items-center"
                    >
                        <h3 className="font-display text-4xl md:text-5xl text-white mb-16 tracking-widest uppercase drop-shadow-lg">
                            Inicie a Operação.
                        </h3>

                        {/* Cyberpunk Glitch Button */}
                        <a
                            href="https://wa.me/556186446934"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative px-10 py-5 bg-orange-600 text-black font-display text-lg md:text-xl tracking-[0.2em] uppercase overflow-hidden shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.8)] transition-shadow duration-300"
                            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)" }}
                        >
                            <span className="relative z-10 flex items-center justify-center gap-4">
                                <MessageSquare className="w-6 h-6 animate-pulse" />
                                Falar com Especialista
                            </span>

                            {/* Hover sweep effect */}
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-in-out z-0" />
                            <div className="absolute inset-0 bg-amber-500 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
