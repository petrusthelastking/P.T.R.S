import type { Metadata } from "next";
import { JsonLd, getTechArticleJsonLd, getBreadcrumbJsonLd } from "@/components/common/JsonLd";

export const metadata: Metadata = {
  title: "Analisis Mendalam Blockchain SUI - Riset Arsitektur, Move VM & Mysticeti | ptrsdev",
  description: "Laporan riset akademis dan teknis tentang arsitektur Blockchain SUI, bahasa pemrograman Sui Move, konsensus Mysticeti/Bullshark, eksekusi paralel, dan pengujian stres TPS/latensi oleh Petrus Rosario (ptrsdev).",
  keywords: [
    "Sui Blockchain Research",
    "Sui Move",
    "Mysticeti Consensus",
    "Parallel Execution",
    "Blockchain Benchmarking",
    "Petrus Rosario",
    "ptrsdev",
    "LXC Containerization",
    "Riset Blockchain Indonesia"
  ],
  authors: [{ name: "Petrus Tyang Agung Rosario", url: "https://ptrsdev.com" }],
  alternates: {
    canonical: "https://ptrsdev.com/library/riset-blockchain/analisis-blockchain-sui",
  },
  openGraph: {
    title: "Analisis Mendalam Blockchain SUI | ptrsdev Technical Research",
    description: "Laporan riset akademis & teknis arsitektur Sui Move, konsensus Mysticeti, eksekusi paralel, dan benchmarking oleh Petrus Rosario.",
    url: "https://ptrsdev.com/library/riset-blockchain/analisis-blockchain-sui",
    siteName: "ptrsdev Research Library",
    type: "article",
    images: [
      {
        url: "/infografis-sui.png",
        width: 1200,
        height: 630,
        alt: "Analisis Performa dan Arsitektur Blockchain SUI",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Analisis Mendalam Blockchain SUI | ptrsdev",
    description: "Laporan riset teknis arsitektur Sui Move & konsensus Mysticeti oleh Petrus Rosario.",
    images: ["/infografis-sui.png"],
  }
};

export default function SuiResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getTechArticleJsonLd({
          title: "Analisis Mendalam Blockchain SUI: Arsitektur, Deployment, dan Pengujian Jaringan",
          description: "Laporan riset mengeksplorasi inovasi arsitektur Sui, bahasa Sui Move, eksekusi paralel, konsensus Mysticeti, benchmarking TPS/latensi, dan chaos testing.",
          url: "https://ptrsdev.com/library/riset-blockchain/analisis-blockchain-sui",
          datePublished: "2026-07-20",
          image: "https://ptrsdev.com/infografis-sui.png",
        })}
      />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Beranda", url: "/" },
          { name: "Library", url: "/library" },
          { name: "Riset Blockchain", url: "/library/riset-blockchain" },
          { name: "Analisis Blockchain SUI", url: "/library/riset-blockchain/analisis-blockchain-sui" }
        ])}
      />
      {children}
    </>
  );
}
