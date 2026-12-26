import type { MetadataRoute } from "next";
import { marca, menu } from "@/config/marca";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...menu.map((m) => m.href), "/agendar", "/creditos"].map((r) => ({ url: `${marca.url}${r}` }));
}
