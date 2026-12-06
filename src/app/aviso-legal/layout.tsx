import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// The page itself is a client component (it reads the language), so its
// metadata lives here.
export const metadata: Metadata = pageMeta(
  "Aviso legal",
  "Datos del titular, condiciones de uso y propiedad intelectual de este sitio.",
  "/aviso-legal",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
