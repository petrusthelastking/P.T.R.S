import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { PortfolioList } from "@/components/sections/PortfolioList";
import { PortfolioFooter } from "@/components/sections/PortfolioFooter";

export const metadata: Metadata = {
  title: "Portofolio Proyek Blockchain & Smart Contracts | ptrsdev",
  description: "Showcase proyek blockchain, Sui Move smart contracts, AuditChain, decentralized applications (dApp), dan platform IoT buatan Petrus Rosario (ptrsdev).",
  keywords: [
    "Portofolio Blockchain",
    "Smart Contract Portfolio",
    "Sui Move Projects",
    "AuditChain",
    "IoT Telemetry Project",
    "Petrus Rosario Portfolio"
  ],
  alternates: {
    canonical: "https://ptrsdev.com/portfolio",
  },
  openGraph: {
    title: "Portofolio Proyek Blockchain & Smart Contracts | ptrsdev",
    description: "Proyek unggulan blockchain, smart contract SUI Move, AuditChain, dan IoT buatan Petrus Rosario (ptrsdev).",
    url: "https://ptrsdev.com/portfolio",
    siteName: "ptrsdev Portfolio",
    images: [{ url: "/logo.png", alt: "ptrsdev Portfolio Showcase" }],
  },
};


export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-sand text-[#1a1a1a] selection:bg-accent-red selection:text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <PortfolioList />
      </main>
      <PortfolioFooter />
    </div>
  );
}
