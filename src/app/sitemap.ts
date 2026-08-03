import { MetadataRoute } from "next";
import { blockchainProjects, uiProjects, generalProjects } from "@/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ptrsdev.com";

  // Static routes
  const staticRoutes = [
    { route: "", priority: 1.0, changeFrequency: "daily" as const },
    { route: "/about", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/portfolio", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/library", priority: 0.8, changeFrequency: "weekly" as const },
    { route: "/library/riset-blockchain", priority: 0.85, changeFrequency: "weekly" as const },
    { route: "/library/riset-blockchain/analisis-blockchain-sui", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/library/riset-blockchain/analisis-blockchain-celestia", priority: 0.9, changeFrequency: "monthly" as const },
  ].map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  // Dynamic portfolio routes
  const allProjects = [...blockchainProjects, ...uiProjects, ...generalProjects];
  const dynamicPortfolioRoutes = allProjects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicPortfolioRoutes];
}

