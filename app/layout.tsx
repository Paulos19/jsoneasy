import type { Metadata } from "next";
import { Rajdhani } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const ethnocentric = localFont({
  src: "../public/fonts/Good-Times-Rg.otf",
  variable: "--font-ethnocentric",
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JSONeasy | Easy Automations for AI Agents",
  description: "Simplifique a automação complexa no N8N. Kits de JSONs e integrações de IA prontas para uso.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${ethnocentric.variable} ${rajdhani.variable} min-h-screen antialiased bg-[#050505] text-white/90`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans bg-[#050505]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
