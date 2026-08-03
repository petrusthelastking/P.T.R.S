import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { LibraryContent } from "@/components/sections/LibraryContent";
import { AboutFooter } from "@/components/sections/AboutFooter";

export const metadata: Metadata = {
  title: "Publikasi Riset Blockchain & Protocol Analysis | ptrsdev",
  description: "Kumpulan riset teknis independen mengenai arsitektur SUI Move, konsensus Mysticeti, Celestia Data Availability, dan benchmarking protokol terdesentralisasi oleh Petrus Rosario (ptrsdev).",
  keywords: [
    "Riset Blockchain",
    "Analisis SUI Move",
    "Celestia DA",
    "Mysticeti Consensus",
    "Petrus Rosario Research",
    "ptrsdev Library"
  ],
  alternates: {
    canonical: "https://ptrsdev.com/library/riset-blockchain",
  },
  openGraph: {
    title: "Publikasi Riset Blockchain & Protocol Analysis | ptrsdev",
    description: "Kumpulan laporan riset teknis SUI Move, Celestia DA, dan arsitektur sistem terdistribusi Petrus Rosario.",
    url: "https://ptrsdev.com/library/riset-blockchain",
    siteName: "ptrsdev Research Library",
    images: [{ url: "/infografis-sui.png", alt: "Riset Blockchain ptrsdev" }],
  },
};

export default function RisetBlockchainPage() {

  return (
    <div className="min-h-screen bg-sand text-[#1a1a1a] selection:bg-accent-red selection:text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <LibraryContent />
      </main>
      <AboutFooter />
    </div>
  );
}
