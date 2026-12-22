import type { MetadataRoute } from "next";
import { legalPages } from "@/lib/pages";
import { catalog } from "@/lib/catalog";

const BASE_URL = "https://ventanodes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // 1. Homepage
  entries.push({
    url: BASE_URL,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
    images: [`${BASE_URL}/images/og-image.png`],
  });

  // 2. Categories landing
  entries.push({
    url: `${BASE_URL}/categories`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  });

  // 3. Category pages + 4. Subcategory pages
  for (const category of catalog) {
    entries.push({
      url: `${BASE_URL}/${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const sub of category.subcategories) {
      entries.push({
        url: `${BASE_URL}/${category.slug}/${sub.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  // 5. Static / legal pages from lib/pages.ts
  for (const page of legalPages) {
    // Skip "categories" if it's already in the list — avoid duplicate
    if (page.slug === "categories") continue;

    const isHighPriority =
      page.slug === "about" ||
      page.slug === "contact" ||
      page.slug === "certificate" ||
      page.slug === "discord";

    entries.push({
      url: `${BASE_URL}/${page.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: isHighPriority ? 0.75 : 0.5,
    });
  }

  return entries;
}