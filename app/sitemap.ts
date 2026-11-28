import type { MetadataRoute } from "next";

/** Every public page on paxvio.com. Add a line when a page is added (product pages come from lib/products.ts). */
const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/products/dtf-builder", priority: 0.9 },
  { path: "/websites", priority: 0.8 },
  { path: "/products/shop-system", priority: 0.6 },
  { path: "/brand", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({
    url: `https://paxvio.com${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
