import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Contact from "@/components/Contact";

export const metadata: Metadata = pageMeta(
  "Contacto",
  "Cuéntame tu proyecto. Respondo en 24h, sin compromiso.",
  "/contacto",
);

export default function ContactoPage() {
  return <Contact as="h1" />;
}
