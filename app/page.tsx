import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Benefits } from "@/components/Benefits";
import { Products } from "@/components/Products";
import { Testimonials } from "@/components/Testimonials";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Header />
      <Hero />
      <HowItWorks />
      <Benefits />
      <Products />
      <Testimonials />
      <Cta />
      <Footer />
    </main>
  );
}
