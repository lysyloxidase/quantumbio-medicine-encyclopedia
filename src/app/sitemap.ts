import type { MetadataRoute } from "next";
import { applicationSlugs, foundationSlugs } from "@/lib/data";
import { getPhenomenonHref } from "@/lib/routes";

const staticRoutes = [
  "",
  "/about",
  "/applications",
  "/computation",
  "/controversies",
  "/decisive-studies",
  "/equations",
  "/foundations",
  "/glossary",
  "/timeline",
  "/playground"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://quantumbio-medicine.example";
  const phenomenonRoutes = [...foundationSlugs, ...applicationSlugs].map(getPhenomenonHref);

  return [...staticRoutes, ...phenomenonRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7
  }));
}
