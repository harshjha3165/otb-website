import type { MetadataRoute } from "next";
import { navLinks, pageLinks, siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set(["/", ...navLinks.map((link) => link.href), ...pageLinks.map((link) => link.href)])
  );

  return routes.map((route) => ({
    url: `${siteConfig.url}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
