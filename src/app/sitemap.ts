import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// No lastModified: it was the build time on every entry, which tells Google
// nothing and teaches it to ignore the field. changefreq and priority are
// ignored by Google outright, so they went too.
const PATHS = ["", "/proyectos", "/servicios", "/sobre-mi", "/contacto", "/aviso-legal", "/politica-privacidad"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
