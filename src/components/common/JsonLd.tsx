import React from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
interface JsonLdProps {
  data: Record<string, any>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// 1. Person & ProfilePage Schema for GEO / AI Search
export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://ptrsdev.com/#person",
        "name": "Petrus Tyang Agung Rosario",
        "alternateName": ["ptrsdev", "Petrus Rosario"],
        "jobTitle": "Blockchain Developer & Researcher",
        "description": "Indonesian Blockchain Developer, Smart Contract Specialist, and Distributed Systems Engineer focused on SUI Move, Rust, Solidity, and IoT infrastructure.",
        "url": "https://ptrsdev.com",
        "image": "https://ptrsdev.com/logo.png",
        "sameAs": [
          "https://github.com/petrusthelastking",
          "https://ptrsdev.com"
        ],
        "knowsAbout": [
          "Sui Move Smart Contracts",
          "Blockchain Architecture",
          "Solidity",
          "Rust Programming Language",
          "Distributed Systems",
          "Change Data Capture (CDC)",
          "Golang",
          "Internet of Things (IoT)",
          "ESP32 Edge Computing",
          "Containerization (LXC / Docker)"
        ],
        "knowsLanguage": ["id", "en"]
      },
      {
        "@type": "ProfilePage",
        "@id": "https://ptrsdev.com/#profilepage",
        "url": "https://ptrsdev.com",
        "name": "ptrsdev Portfolio - Petrus Rosario",
        "mainEntity": { "@id": "https://ptrsdev.com/#person" }
      }
    ]
  };
}

// 2. WebSite Schema
export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://ptrsdev.com/#website",
    "url": "https://ptrsdev.com",
    "name": "ptrsdev Portfolio",
    "description": "Portofolio profesional Petrus Rosario (ptrsdev) - Blockchain Developer & Researcher",
    "publisher": {
      "@id": "https://ptrsdev.com/#person"
    },
    "inLanguage": "id-ID"
  };
}

// 3. BreadcrumbList Schema
export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith("http") ? item.url : `https://ptrsdev.com${item.url}`
    }))
  };
}

// 4. SoftwareSourceCode / CreativeWork Schema for Projects
export function getProjectJsonLd(project: {
  title: string;
  desc: string;
  slug: string;
  year?: string;
  tech?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `https://ptrsdev.com/portfolio/${project.slug}/#project`,
    "name": project.title,
    "description": project.desc,
    "url": `https://ptrsdev.com/portfolio/${project.slug}`,
    "author": {
      "@id": "https://ptrsdev.com/#person"
    },
    "dateCreated": project.year || "2026",
    "keywords": project.tech ? project.tech.join(", ") : "Blockchain, Web3, Smart Contracts"
  };
}

// 5. TechArticle / ScholarlyArticle Schema for Research
export function getTechArticleJsonLd(article: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${article.url}/#article`,
    "headline": article.title,
    "description": article.description,
    "url": article.url,
    "author": {
      "@id": "https://ptrsdev.com/#person"
    },
    "publisher": {
      "@id": "https://ptrsdev.com/#person"
    },
    "datePublished": article.datePublished || "2026-07-01",
    "inLanguage": ["id", "en"],
    "image": article.image || "https://ptrsdev.com/infografis-sui.png",
    "proficientIn": ["SUI Blockchain", "Move Language", "Consensus Algorithms", "LXC Containers"]
  };
}

export default JsonLd;

