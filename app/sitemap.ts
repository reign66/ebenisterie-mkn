import type { MetadataRoute } from "next";
import { site, projects } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/mobilier-sur-mesure`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/renovation-surcyclage`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/agencement-interieur`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/a-propos`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/localisation`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.url}/portfolio#${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes];
}
