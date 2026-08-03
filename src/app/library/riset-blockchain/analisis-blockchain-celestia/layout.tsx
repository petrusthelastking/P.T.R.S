import type { Metadata } from "next";
import { JsonLd, getTechArticleJsonLd, getBreadcrumbJsonLd } from "@/components/common/JsonLd";

export const metadata: Metadata = {
  title: "Analisis Modular Blockchain Celestia - Data Availability & DAS | ptrsdev",
  description: "Laporan riset akademis dan teknis arsitektur modular blockchain Celestia, Data Availability Sampling (DAS), Rollups integration, dan pengujian throughput blob data oleh Petrus Rosario (ptrsdev).",
  keywords: [
    "Celestia Modular Blockchain",
    "Data Availability Sampling",
    "DAS",
    "Rollups Data Availability",
    "Celestia Research",
    "Petrus Rosario",
    "ptrsdev",
    "Modular Architecture",
    "Riset Blockchain Indonesia"
  ],
  authors: [{ name: "Petrus Tyang Agung Rosario", url: "https://ptrsdev.com" }],
  alternates: {
    canonical: "https://ptrsdev.com/library/riset-blockchain/analisis-blockchain-celestia",
  },
  openGraph: {
    title: "Analisis Modular Blockchain Celestia | ptrsdev Technical Research",
    description: "Laporan riset akademis & teknis arsitektur modular Celestia, Data Availability Sampling (DAS), dan benchmarking oleh Petrus Rosario.",
    url: "https://ptrsdev.com/library/riset-blockchain/analisis-blockchain-celestia",
    siteName: "ptrsdev Research Library",
    type: "article",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "Analisis Modular Blockchain Celestia",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Analisis Modular Blockchain Celestia | ptrsdev",
    description: "Laporan riset teknis Data Availability Sampling Celestia oleh Petrus Rosario.",
    images: ["/logo.png"],
  }
};

export default function CelestiaResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getTechArticleJsonLd({
          title: "Analisis Mendalam Modular Blockchain Celestia: Data Availability & Sampling",
          description: "Laporan riset teknis mengeksplorasi Data Availability Sampling (DAS), arsitektur modular Celestia, integrasi rollup, dan benchmarking throughput blob data.",
          url: "https://ptrsdev.com/library/riset-blockchain/analisis-blockchain-celestia",
          datePublished: "2026-07-25",
          image: "https://ptrsdev.com/logo.png",
        })}
      />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Beranda", url: "/" },
          { name: "Library", url: "/library" },
          { name: "Riset Blockchain", url: "/library/riset-blockchain" },
          { name: "Analisis Blockchain Celestia", url: "/library/riset-blockchain/analisis-blockchain-celestia" }
        ])}
      />
      {children}
    </>
  );
}
