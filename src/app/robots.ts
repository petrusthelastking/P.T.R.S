import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Anthropic-ai",
          "PerplexityBot",
          "Google-Extended",
          "Bytespider",
          "CCBot",
          "Applebot-Extended",
          "Cohere-ai",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://ptrsdev.com/sitemap.xml",
  };
}

