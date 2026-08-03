import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { LibraryIntro } from "@/components/sections/LibraryIntro";
import { AboutFooter } from "@/components/sections/AboutFooter";

export const metadata: Metadata = {
  title: "Perpustakaan Riset & Dokumentasi Teknis Blockchain | ptrsdev",
  description: "Pusat riset akademis & teknis blockchain, analisis SUI Move, konsensus Mysticeti, Celestia Data Availability, dan dokumen sistem terdistribusi Petrus Rosario (ptrsdev).",
  keywords: [
    "Library Riset Blockchain",
    "Riset Blockchain Indonesia",
    "Dokumentasi SUI Move",
    "Analisis Celestia",
    "Petrus Rosario Research"
  ],
  alternates: {
    canonical: "https://ptrsdev.com/library",
  },
  openGraph: {
    title: "Perpustakaan Riset & Dokumentasi Teknis Blockchain | ptrsdev",
    description: "Pusat riset akademis & analisis teknis blockchain, konsensus Mysticeti, dan Data Availability oleh Petrus Rosario.",
    url: "https://ptrsdev.com/library",
    siteName: "ptrsdev Research Library",
    images: [{ url: "/logo.png", alt: "ptrsdev Library & Research Hub" }],
  },
};


export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-sand text-[#1a1a1a] selection:bg-accent-red selection:text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <LibraryIntro />
      </main>
      <AboutFooter />
    </div>
  );
}
