import type { MetadataRoute } from "next";
import { firm, siteUrl } from "@/content/firm";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = firm.lastUpdated ? new Date(`${firm.lastUpdated} UTC`) : undefined;
  return ["/", "/privacy", "/disclaimer"].map((path) => ({ url: siteUrl + path, lastModified }));
}
