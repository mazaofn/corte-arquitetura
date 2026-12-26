import type { MetadataRoute } from "next";
import { casas } from "@/lib/casas";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...casas.map((c) => `/casas/${c.slug}`), "/escritorio", "/contato", "/creditos"].map((rota) => ({ url: `${site.url}${rota || "/"}` }));
}
