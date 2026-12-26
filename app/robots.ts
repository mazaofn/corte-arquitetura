import type { MetadataRoute } from "next";
import { marca } from "@/config/marca";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${marca.url}/sitemap.xml` };
}
