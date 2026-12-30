import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/event";

/** Public pages only. /statements is for event day, /team is hidden and /admin is private. */
const paths = ["", "/register", "/vault"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
