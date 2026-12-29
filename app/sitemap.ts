import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/firm";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy", "/disclaimer"].map((path) => ({ url: siteUrl + path }));
}
