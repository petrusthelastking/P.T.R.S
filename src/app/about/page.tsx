import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { AboutHero } from "@/components/sections/AboutHero";
import { AboutMethodology } from "@/components/sections/AboutMethodology";
import { AboutPrinciples } from "@/components/sections/AboutPrinciples";
import { AboutFooter } from "@/components/sections/AboutFooter";

export const metadata: Metadata = {
  title: "Tentang Petrus Rosario (ptrsdev) | Blockchain Developer & Researcher",
  description: "Biografi, metodologi riset, keahlian SUI Move & Rust, serta prinsip-prinsip Petrus Rosario (ptrsdev) dalam merancang arsitektur blockchain terdistribusi dan IoT.",
  keywords: [
    "Petrus Tyang Agung Rosario",
    "Petrus Rosario",
    "ptrsdev About",
    "Blockchain Developer Indonesia",
    "SUI Move Researcher",
    "Distributed Systems Specialist"
  ],
  alternates: {
    canonical: "https://ptrsdev.com/about",
  },
  openGraph: {
    title: "Tentang Petrus Rosario (ptrsdev) | Blockchain Developer & Researcher",
    description: "Metodologi riset, keahlian SUI Move & Rust, serta prinsip rekayasa sistem terdistribusi Petrus Rosario.",
    url: "https://ptrsdev.com/about",
    siteName: "ptrsdev Portfolio",
    type: "profile",
    images: [{ url: "/logo.png", alt: "Petrus Rosario ptrsdev" }],
  },
};


export default function AboutPage() {
  return (
    <div className="min-h-screen bg-sand text-[#1a1a1a] selection:bg-accent-red selection:text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <AboutHero />
        <AboutMethodology />
        <AboutPrinciples />
      </main>
      <AboutFooter />
    </div>
  );
}
