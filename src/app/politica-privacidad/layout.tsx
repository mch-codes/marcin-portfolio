import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// The page itself is a client component (it reads the language), so its
// metadata lives here.
export const metadata: Metadata = pageMeta(
  "Política de privacidad",
  "Qué datos recojo con el formulario de contacto, para qué y cómo ejercer tus derechos.",
  "/politica-privacidad",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
